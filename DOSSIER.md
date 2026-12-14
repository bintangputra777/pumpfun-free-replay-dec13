# Dossier — pumpfun-free-replay-dec13

Competition: u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750, $2 top 10,
free, closes 2026-12-16T14:20Z. Same pumpfun-replay/v2 harness as dec14a
(10 SOL, max 5 positions, 1% reserve order cap, 2-slot latency, guardrails
>=20 coins round trips, DD <=50%, prize only if net PnL > 0).

Variant: smaller size (0.06 SOL fixed, exposure cap 0.4 SOL), 300-slot time
stop, same selectivity (age >=5000 slots, >=3 SOL net inflow, >=10 buyers,
nearHigh 0.98). An earlier-entry variant (age 3000, net 2, buyers 8) tested
worse (-0.129 SOL/24h) and was rejected.

Results (kit dev 24h, local engine port): net -0.0234 SOL, 80 fills, 33 coins,
40 trips, 6 wins, max DD 0.4%. 6h slices: -0.0114 / -0.0312 / -0.0014 /
-0.0065. Baselines: pilot momentum -9.387, reversion -4.016, sniper -0.489,
hold cash 0. Deterministic; two identical runs verified.
