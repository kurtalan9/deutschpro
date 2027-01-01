"""Almanca Vikisözlük dökümünden (kaikki.org, CC BY-SA 4.0) build.py için gereken alanları çıkarır.

Kullanım: python extract.py <de.jsonl> <de_50k.txt>
  de_50k.txt : https://github.com/hermitdave/FrequencyWords (2018, CC BY-SA 4.0)
Türkçe çevirisi olan ya da sık kullanılan maddeler kalır.
"""
import gzip
import json
import sys
import urllib.request

URL = "https://kaikki.org/dewiktionary/Deutsch/kaikki.org-dictionary-Deutsch.jsonl.gz"
KINDS = ("noun", "verb", "adj", "adv", "conj", "prep", "particle", "phrase", "pron", "intj", "adv_phrase")
MAX_RANK, MAX_SENSES, MAX_FORMS = 15000, 5, 400


def select(line, rank):
    has_turkish = b'"lang_code": "tr"' in line
    if not has_turkish and b'"form_of"' in line:
        return None
    d = json.loads(line)
    rk = rank.get(d["word"].lower())
    senses = [s for s in d.get("senses", []) if not s.get("form_of")][:MAX_SENSES]
    if d.get("pos") not in KINDS or not senses or (not has_turkish and (rk is None or rk > MAX_RANK)):
        return None
    return {
        "w": d["word"], "pos": d["pos"], "tags": d.get("tags"), "rk": rk,
        "tr": [{k: t.get(k) for k in ("word", "sense", "sense_index")} for t in d.get("translations", []) if t.get("lang_code") == "tr"],
        "forms": [] if d["pos"] == "adj" else [(f["form"], f.get("tags", [])) for f in d.get("forms", [])][:MAX_FORMS],
        "st": [s.get("tags", []) for s in senses], "idx": [s.get("sense_index") for s in senses],
    }


def main():
    out_file, freq_file = sys.argv[1:3]
    with open(freq_file, encoding="utf-8") as file:
        rank = {line.split()[0]: i for i, line in enumerate(file)}
    request = urllib.request.Request(URL, headers={"User-Agent": "dictionary-build"})
    with urllib.request.urlopen(request) as response, open(out_file, "w", encoding="utf-8") as out:
        for line in gzip.GzipFile(fileobj=response):
            entry = select(line, rank)
            if entry:
                out.write(json.dumps(entry, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    main()
