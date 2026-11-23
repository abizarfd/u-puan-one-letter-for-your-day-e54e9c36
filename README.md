# One Letter for Your Day — entry

Exactly one letter, written to `/output/entry.txt` by `main.ts`
(Node 22, stdlib only, no dependencies, no network).

The letter:

> Z

Z stands for **zero sleep** — 3 a.m., eyes open, alarm in two hours.
Chosen over two other candidates after a local A/B against the judge's
brief: H ("hangover") risks being read as "happy", a vague mood; X
("exhausted") names a state rather than a picture. Z's word family
(zero sleep, zonked, zombie) all point the same way, and the number
zero makes the picture exact.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` validates the letter before writing (exactly one character,
A to Z, nothing else), writes it, then reads the file back and verifies
it matches byte for byte, exiting non-zero on any failure.

## License

MIT — see `LICENSE`.
