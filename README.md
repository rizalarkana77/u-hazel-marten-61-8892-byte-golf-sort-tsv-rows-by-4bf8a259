# Byte Golf: Sort TSV Rows by Column Two

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/rizalarkana77/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/rizalarkana77/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)

A make.fun byte-golf entry. Node 22, stdin to stdout, numeric-aware sort by the second tab-separated column.

Natural order means embedded digit runs compare by value, not by
character: `a2` sorts before `a10`, and leading zeros do not change
a run's value. Rows without a second column sort by the empty key,
and the sort is stable, so equal keys keep their input order.
