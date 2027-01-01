"""Genişletilmiş sözlüğü üretir: src/content/extra/words.json

Kullanım: python build.py <de.jsonl> <tr.jsonl> <kelimeler.json> <supplement.txt> <çıktı.json>
  de.jsonl   : extract.py çıktısı (Almanca Vikisözlük, kaikki.org)
  tr.jsonl   : https://kaikki.org/trwiktionary/Almanca/ (Türkçe Vikisözlük)
  kelimeler.json : scripts/export-content.mjs çıktısı; uygulamada kartı olan kelimeler dışarıda kalır
Kaynak lisansı CC BY-SA 4.0; üretilen dosya da aynı lisanstadır. Sıra, FrequencyWords (CC BY-SA 4.0) sıklığıdır.

Dosya: {words: [[kelime, tür, Türkçe, sıklık bandı, elle yazıldı mı, artikel?, çoğul?]], verbs: {mastar: [ich, du, er, ihr, Präteritum, ist|hat, Partizip II]}}
verbs, uygulamada kartı olan fiilleri de içerir.
"""
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

KINDS = {"noun": "n", "verb": "v", "adj": "a", "adv": "w", "conj": "w", "prep": "w"}
BAD = {"vulgar", "archaic", "obsolete", "dated", "derogatory", "outdated", "offensive", "slur"}
ARTICLE = {"masculine": "der", "feminine": "die", "neuter": "das"}
MAX_RANK, MAX_SENSES, MAX_TRANSLATIONS = 50000, 3, 4
BANDS = (2500, 10000)
VULGAR_TURKISH = re.compile(r"sıç|sik[mt]|amc|götü|orospu|piç")
# Eş yazımlı fiillerde öğrencinin karşılaşacağı yaygın çekim (Partizip II ile seçilir)
PREFERRED = dict(pair.split(":") for pair in """löschen:gelöscht auslöschen:ausgelöscht unterhalten:unterhalten überlegen:überlegt übersetzen:übersetzt
wachsen:gewachsen raten:geraten können:gekonnt heißen:geheißen quellen:gequollen wiederholen:wiederholt umziehen:umgezogen übergeben:übergeben
unterstützen:unterstützt überlassen:überlassen umgehen:umgegangen bereiten:bereitet erschrecken:erschreckt überfahren:überfahren
übergehen:übergangen umgeben:umgeben durchsetzen:durchgesetzt übersehen:übersehen weichen:gewichen unternehmen:unternommen
überfallen:überfallen durchschauen:durchschaut hintergehen:hintergangen schleifen:geschliffen schmeißen:geschmissen schaffen:geschafft
backen:gebacken bewegen:bewegt wiegen:gewogen hängen:gehangen abhängen:abgehangen überstehen:überstanden überspringen:übersprungen
schrecken:geschreckt anhängen:angehängt durchgehen:durchgegangen durchziehen:durchgezogen durchschneiden:durchgeschnitten
durchdringen:durchdrungen scheren:geschoren""".split())
IHR = dict(können="könnt", wollen="wollt", mögen="mögt", sollen="sollt", dürfen="dürft", müssen="müsst", wissen="wisst", rutschen="rutscht", vermögen="vermögt")
# Eş yazımlı isimde öğrencinin karşılaşacağı artikel; diğeri nadir, yöresel ya da çevirisi belirsiz
PREFERRED_ARTICLE = dict(pair.split(":") for pair in """Bar:die Blei:das Boot:das Bridge:das Bulle:der Diamant:der Eimer:der Fund:der
Gift:das Heroin:das Hundert:das Hut:der Koch:der Kredit:der Kristall:der Lachs:der Lavendel:der Lob:das Mittel:das Modul:das Quadrat:das
Rolle:die Schütze:der Sieben:die Stift:der Transit:der Tropfen:der Tun:das Weizen:der Wurm:der Band:das""".split())
# Kaynakta bulunmayan ya da eskimiş biçim içeren maddelerin dil bilgisi
EXTRA = {
    ("einziehen", "verb"): ["ziehe ein", "ziehst ein", "zieht ein", "zieht ein", "zog ein", "ist", "eingezogen"],
    ("ankreuzen", "verb"): ["kreuze an", "kreuzt an", "kreuzt an", "kreuzt an", "kreuzte an", "hat", "angekreuzt"],
    ("anprobieren", "verb"): ["probiere an", "probierst an", "probiert an", "probiert an", "probierte an", "hat", "anprobiert"],
    ("basteln", "verb"): ["bastle", "bastelst", "bastelt", "bastelt", "bastelte", "hat", "gebastelt"],
    ("begründen", "verb"): ["begründe", "begründest", "begründet", "begründet", "begründete", "hat", "begründet"],
    ("besichtigen", "verb"): ["besichtige", "besichtigst", "besichtigt", "besichtigt", "besichtigte", "hat", "besichtigt"],
    ("chatten", "verb"): ["chatte", "chattest", "chattet", "chattet", "chattete", "hat", "gechattet"],
    ("eintragen", "verb"): ["trage ein", "trägst ein", "trägt ein", "tragt ein", "trug ein", "hat", "eingetragen"],
    ("leidtun", "verb"): ["tue leid", "tust leid", "tut leid", "tut leid", "tat leid", "hat", "leidgetan"],
    ("schimpfen", "verb"): ["schimpfe", "schimpfst", "schimpft", "schimpft", "schimpfte", "hat", "geschimpft"],
    ("schneien", "verb"): ["", "", "schneit", "", "schneite", "hat", "geschneit"],
    ("spazieren gehen", "verb"): ["gehe spazieren", "gehst spazieren", "geht spazieren", "geht spazieren", "ging spazieren", "ist", "spazieren gegangen"],
    ("umsteigen", "verb"): ["steige um", "steigst um", "steigt um", "steigt um", "stieg um", "ist", "umgestiegen"],
    ("umtauschen", "verb"): ["tausche um", "tauschst um", "tauscht um", "tauscht um", "tauschte um", "hat", "umgetauscht"],
    ("fragen", "verb"): ["frage", "fragst", "fragt", "fragt", "fragte", "hat", "gefragt"],
    ("bieten", "verb"): ["biete", "bietest", "bietet", "bietet", "bot", "hat", "geboten"],
    ("gebären", "verb"): ["gebäre", "gebärst", "gebärt", "gebärt", "gebar", "hat", "geboren"],
    ("melken", "verb"): ["melke", "melkst", "melkt", "melkt", "melkte", "hat", "gemolken"],
    ("flechten", "verb"): ["flechte", "flichtst", "flicht", "flechtet", "flocht", "hat", "geflochten"],
    ("anerkennen", "verb"): ["erkenne an", "erkennst an", "erkennt an", "erkennt an", "erkannte an", "hat", "anerkannt"],
    ("auferstehen", "verb"): ["auferstehe", "auferstehst", "aufersteht", "aufersteht", "auferstand", "ist", "auferstanden"],
    ("zunehmen", "verb"): ["nehme zu", "nimmst zu", "nimmt zu", "nehmt zu", "nahm zu", "hat", "zugenommen"],
    ("bezweifeln", "verb"): ["bezweifle", "bezweifelst", "bezweifelt", "bezweifelt", "bezweifelte", "hat", "bezweifelt"],
    ("umsetzen", "verb"): ["setze um", "setzt um", "setzt um", "setzt um", "setzte um", "hat", "umgesetzt"],
    ("vereinfachen", "verb"): ["vereinfache", "vereinfachst", "vereinfacht", "vereinfacht", "vereinfachte", "hat", "vereinfacht"],
    ("Gleichberechtigung", "noun"): ["die", ""],
    ("Weiterbildung", "noun"): ["die", "Weiterbildungen"],
    ("Umweltverschmutzung", "noun"): ["die", "Umweltverschmutzungen"],
}


def lines(path):
    with open(path, encoding="utf-8") as file:
        yield from map(json.loads, file)


def supplement(path):
    pos, out = None, {}
    for raw in Path(path).read_text("utf-8").splitlines():
        if raw.startswith("## "):
            pos = raw[3:]
        elif "=" in raw and not raw.startswith("#"):
            word, meaning = raw.split("=", 1)
            out[(word, pos)] = meaning
    return out


def clean(text):
    text = re.sub(r"\s+", " ", re.sub(r"\[.*?\]|\{.*?\}|\(\s*\)", "", text or "")).strip(" .,;:")
    return text if not VULGAR_TURKISH.search(text) and 0 < len(text) <= 45 and re.fullmatch(r"[\w\s'’()/,;.\-!?âîû]+", text) and not re.search(r"[\u0370-\uffff]", text) else ""


def meaning_of(entry):
    """İlk üç anlamın çevirileri; kötüye işaretli anlamlar atlanır."""
    allowed = [i for i, tags in zip(entry["idx"], entry["st"]) if i and not set(tags) & BAD][:MAX_SENSES]
    groups = []
    for index in allowed:
        words = []
        for t in entry["tr"]:
            word = clean(t["word"])
            if t["sense_index"] == index and word and word not in words and not any(word in g for g in groups):
                words.append(word)
        if words:
            groups.append(words[:2])
    flat, out = 0, []
    for words in groups:
        words = words[: MAX_TRANSLATIONS - flat]
        flat += len(words)
        if words:
            out.append(", ".join(words))
    return "; ".join(out)


def unique(values):
    return list(dict.fromkeys(v for v in values if v and v not in ("—", "-")))


def noun_facts(entry):
    articles = unique(ARTICLE.get(t) for t in entry["tags"] or [])
    if len(articles) != 1:
        return None
    plurals = unique(f for f, tags in entry["forms"] if set(tags) == {"nominative", "plural"})
    singulars = [f for f, tags in entry["forms"] if "nominative" in tags and "singular" in tags]
    if not singulars and not plurals:
        return None
    return [articles[0], " / ".join(plurals[:2])]


def verb_facts(entry):
    def find(*tags):
        return [f for f, t in entry["forms"] if set(t) == set(tags)]

    # Dönüşlü fiillerde tablo ayrıca "ich freue mich" gibi tam cümleler içerir; yalın biçimler yeter.
    present = [f for f in find("present") if not re.match(r"(ich|du|er|wir|ihr|sie)[ /]", f)]
    past = find("past")
    participle, auxiliary = find("participle-2", "perfect"), unique(find("auxiliary", "perfect"))
    if not (present and past and participle and auxiliary):
        return None
    aux = "/".join("ist" if a == "sein" else "hat" for a in auxiliary[:2])
    plural = find("imperative", "plural")
    # Sıra: ich (bazen iki yazım), du (bazen iki yazım), er. "du" biçimi -st ile biter; "ich" bitmez.
    rest = unique(present[:-1])
    second = [f for f in rest if f.split()[0].endswith("st") and f != rest[0]]
    du = second[0] if second else rest[-1] if len(rest) > 1 else ""
    if du.endswith(("zest", "ßest")):
        du = present[-1]
    ich = " / ".join(f for f in rest if f == rest[0] or not f.split()[0].endswith("t")) if len(rest) > 1 else ""
    # Emir kipinin çoğulu ile "ihr" biçimi aynıdır.
    ihr = IHR.get(entry["w"]) or (plural[0].rstrip("!") if plural and ich else "")
    return [ich, du, present[-1], ihr, past[0], aux, participle[0]]


def main():
    de_file, tr_file, app_file, extra_file, out_file = sys.argv[1:6]
    own = supplement(extra_file)
    turkish = defaultdict(list)
    for row in lines(tr_file):
        for sense in row["senses"]:
            tags = sense.get("tags", [])
            if sense.get("glosses") and not sense.get("form_of") and "form-of" not in tags and not set(tags) & BAD:
                turkish[(row["word"], row["pos"])].append(clean(sense["glosses"][0]))
    app_words = json.loads(Path(app_file).read_text("utf-8"))
    in_app = {f"{w['article']} {w['de']}" if w["article"] else w["de"] for w in app_words}
    app_verbs = {w["de"] for w in app_words if w["kind"] == "verb"}

    rows, rows_by_id, seen, others = [], {}, set(), {}
    verbs = {word: facts for (word, pos), facts in EXTRA.items() if pos == "verb"}
    entries = list(lines(de_file)) + [
        {"w": w, "pos": p, "rk": None, "tr": [], "tags": None, "forms": [], "idx": [], "st": []} for w, p in own]
    # Seçilmeyen çekimin çevirisi, seçilenin çevirisi yoksa kullanılabilsin diye en sonda işlenir.
    # Elle yazılan karşılık Vikisözlük'ten önce gelir.
    entries.sort(key=lambda e: (e["w"], e["pos"]) not in own)
    entries.sort(key=lambda e: e["pos"] == "verb" and e["w"] in PREFERRED and PREFERRED[e["w"]] in {f for f, _ in e["forms"]})
    for e in entries:
        word, pos = e["w"], e["pos"]
        key = (word, pos)
        written = own.get(key)
        if pos not in KINDS or (not written and not (pos == "verb" and word in app_verbs) and (e["rk"] is None or e["rk"] >= MAX_RANK)):
            continue
        if not re.fullmatch(r"[A-Za-zÄÖÜäöüßé\-]{2,30}", word) or (len(word) < 5 and word.isupper()):
            continue
        if (pos == "noun") != word[0].isupper():
            continue
        facts = EXTRA.get(key)
        if not facts and pos == "noun":
            facts = noun_facts(e)
        elif not facts and pos == "verb":
            facts = verb_facts(e)
        elif not facts:
            facts = []
        if facts is None:
            continue
        if pos == "noun" and PREFERRED_ARTICLE.get(word, facts[0]) != facts[0]:
            continue
        if pos == "verb" and word in PREFERRED and facts[6] != PREFERRED[word]:
            others[word] = others.get(word) or meaning_of(e)
            continue
        if pos == "verb":
            verbs.setdefault(word, facts)
        if (f"{facts[0]} {word}" if pos == "noun" else word) in in_app:
            continue
        meaning = written or meaning_of(e) or others.get(word) or ", ".join(unique(w.strip() for g in turkish[key] for w in re.split("[,;]", g))[:MAX_TRANSLATIONS])
        # Aynı kelimenin ikinci kaydı yalnız başka artikel ya da başka çekimle ayrı maddedir.
        identity = (word, KINDS[pos], facts[0] if pos == "noun" else "")
        if not meaning or identity in rows_by_id or (written and key in seen):
            # Aynı kelime iki türde elle yazıldıysa (ör. edat ve bağlaç) anlamlar birleşir.
            if written and key not in seen and rows_by_id[identity][4]:
                rows_by_id[identity][2] += f"; {written}"
            seen.add(key)
            continue
        seen.add(key)
        rank = e["rk"] if e["rk"] is not None else MAX_RANK
        band = 0 if rank < BANDS[0] else 1 if rank < BANDS[1] else 2
        row = [word, KINDS[pos], meaning, band, 1 if written else 0, *(facts if pos == "noun" else [])]
        rows.append(row)
        rows_by_id[identity] = row
    rows.sort(key=lambda r: r[0].lower())
    Path(out_file).parent.mkdir(parents=True, exist_ok=True)
    Path(out_file).write_text(json.dumps({"words": rows, "verbs": verbs}, ensure_ascii=False, separators=(",", ":")), "utf-8")
    missing = [k for k in own if k not in seen and k[0] not in in_app]
    print(len(rows), "madde;", len(verbs), "fiil; çekimi olmayan:", sorted(app_verbs - verbs.keys()), "alınamayan:", missing)


if __name__ == "__main__":
    main()
