/* BSS Approval Sheet — no CDN or third-party PDF service.
 * Canvas renders the same form for screen and direct A3 landscape PDF download.
 * All personnel, times, status and TTD come from the authorized Apps Script API.
 */
(function(root){
  'use strict';
  const W=1150, SCALE=3, PER_GROUP=13, PER_PAGE=3, PAGE_W=1190.55, PAGE_H=841.89;
  const BSS_LOGO_DATA_URL='data:image/webp;base64,UklGRjQiAABXRUJQVlA4WAoAAAAgAAAA3gIADwEASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggRiAAADC0AJ0BKt8CEAE+aSyURaQiopp5RUBABoSzN3wvin5GD6fYw3P79l9DTgHT/uf89tevi7/Ff2b9xPHNjX319W/u37O/3j9uvSura/BX5CfmZoA+2ZXfPZ+q/xX48fOz/Vf8H/AfhH9C/0L/z/cC/Wv/g/sJ77v/L/u/7p7wP3g9RP9A/vX7B+9//uP2O91/9R/1/61/6r5AP5//V//h66Hsa/uv7Av9A/3f//9eH9x/h6/sX/M/dD2mP//+//d69K/1l/zPaB/Z+lg9ie03KKicfLvsl+t/tH7jfFn+w/33gnwAvxv+X/q3v94APq9/vvTj9p80/sb7AH85/rn/U/rnnfeD793/5PsAfyT+zfs77HP1R6MPqv9qfgV/YHrKeiSsYouOuk9zq8GfGSS4cNGK3TmRneas8Oi2ofdhqdFT3R+W2MG5chtSsm8Bz8nwz5soaIBe+/DPmOogTnWfgJQNVs5NIf+iR0p/GFiIsF777+Nrolz+uHUuOf1Rn58K3TmRnjRMZ/+EVfbXAk+ZhvdAJZPvw0YrdOWvgZAC+GNxbCZzI7oS95RsF778NGGroZIJG6G5upGzrH6M8aJjRAL334aBDPUjrIuE1OP+NHVit05kZ4zmJNosu1rOJywLrgXcTAJZN5of5Tfgga788l6dl01hVuIt41tOvjXz0ova4iLBE9amM5um+mEbCn/w0GBjQfg6DF7t2RkeV8xJ72ZHOTYvD+8U8dQ3NbDqQImztZuyMjyvir3YrRcST1UuuCRMZJ7qP5xZb0w8wgF7cyW3syR+TiuXBsE9+LcjD/JheJ/5TOuXBsE9+W/XjxUhB3DuCQscjnBFTNgrQL4/ZDWYAFfBdBjgADCtS0oa8x70zCGI36c9m6ZDsh2YKgzDm0WMrq6jr+mcOzsz3hvBV0vIpQ7RnY5S5eyMst0VI020V7DdU2euuHcNWSkywrXkZtwGjqPNu/HODL1KgMiF9xeU5njOuIjGDendK6jRDnBqOrN+vDdcC7c1Pn/rskEbhc9ceavJLjGWzIzxO4mASl5FA+Nug5G9P9Hgcr/MHmOj7rxXpIyJFj7lhMM2wK8A++xpB6xELCa2M2VCYMiRY+5YTDSgUr9YuXTeMNn54ehj7lhMNKBeBcMTVYI6OosLF+EhpqMBdcC7iYBKXJmFlbe520qYL7mfBh4PHVit05kZ2PJBvhKA0h4AJ46seDx1YrdJ7DDVaaGj/FWONuLETk52lq7O5vsTJzoFianZBXAwALHrT19xfYeTnaWq+0vwSu4FaGRRepZTRBS/WdJa0zJp4dNLT1d/MgchJo0eunot8XPFHA/W4fQoiwXvt5nufZ3nWft9hv+GjFbpzIt8c6QXQPNLAnQhEjGeNExogF77fQW2vsY6G94HJERKu/MJho+adhdKxXVG3KbQf7lhL4BN5aEfuHERjmy8GKBKfLSo4PNw+5IZm4fNwR/aZhJ4biY+GsYUDNKoZXGB4Gwv/kif7twuscKPpfBYc1ie0o+987bofE4Te+9XdYn1CbwvjjXhHCMs0cXKkpRXl778NBB1ghI4LNDUCjYq56xW6U6pIlKgpKoW4Mx+lvG/FWTdYrUmv1WXd0DcNuHT1Dl7goWlq+i6oT32NuyG/N4yM8aJMt1+hs9ReYTuh5v8bENmU5kZ2OV+S4GMuew1IwGM8TuLQEsn3WPjSoTaEP8n4Awb1tFiIsFz78NGIhwp5QFIMAms0ZRXTmRnieMaIBOqsGpLQ3Nz4R0VbsxlCAXvvw0YrdOWuDQpTeGPUA2sZ388dWK3TmRnjLyzif/x5rowZnnclwXvvw0YrdOWzJrs+6TSnvSpXLWQpIiwXvvw0YhvLJK0VUZWIzVpBA4vuseuO3DRit05kW+L5sHILTubGcwAgv0dUZal778NGK2CCQ7hHSD02E3fSIO4IAAA/v66AC596lH/pOuozdedpvsJAu2M0Kqep9dgXHQmZ0xxBgiB/Y6kBhgu2clQbYl1S9rdVugvCvpZj6cbd6b3GXLMS1GWAA8k8mq+opH5ETkfOD44NelX1xJk7oKl39rx7m/CLj1LkC+x4r1UXUhaZ3a8K5nIrQHk9YihTKoX0CA6UnreJMu46GKI19Kkx9kUswy/O8e3ybrDpLr8IHvt9BAvQxYI9kHer0OU39PFY69xpWcvOZj5+0GxrY9KPedYmNSmeG46oHjjM4y9BVyYBXVS8V8615VWqRcvbNcOJBid6qk7ZbH9IR4vTnsRNzOgHcfxDeKksxMfLKo/v6nO+c62mCf4BDDI7r7robivpYZ7z+iF14Db/nQiGRMXOwnWB4q+3NSEloywkUZKTUzBLWbam7rfl27AqBrPVSsOzWLQQY8ImeNaLBmHOCxlsht9pzlpetRGVQuAdpJyA+VySk8/sSvNvpcQ68hrRbX2FelEUtmf0Ho51FpgDhGsXO9dtvPFoIGtqD1mHKZwRN3cvDAt8TS/8kCG0iuGxgJkUV5GH4ySSRyaXbM/6w64XIv9mQgX0WaPkKo8+nW5VuW/DKOga+ILXDSJAUoNQey/XB5oACD+CQOCoFOJhyQHoXBqGqFdTU7yzFrglAXpRxPon69BOoan/aa3gebiTLtRsaK4TxXg+iltWBEMKHZ765wA1g7LwMYA/XLQn0eby1rABNf+FtCf0o+LEFVLvhW7089OjTaLmU2s7LY4VFNV6DHcwEPO32KzYWYbKgQJuObqmTtitPzFZjMSWMIjpknOggNY23LSyP1u5ZxDI8a5D9fj3f3m/qP+gAfwhIiVedXZkLt0b9+ydk9vvkE/DZPPv6xLaqiy3u3a4fNjv/1EQo94XW/wBiRm5mfGI7Ec63mJ42PYkZSB6qv/DmfFvijHPsCvyZIKIqeoE+0nJqQhzDI54z6cy1iM1sTWzouaGoc5PSBHEHT+BWmMlb7hwBaWm3UlzxiCqX7ZIrqPPfpDEJZc3x4R7+yTB8/hziDWbVcE3hoXUaUCYd7jTqw+TDfmShV3MQZc5wQc2NrA2cXmdRU5ZmdztjTtuL2nqq/76stzL567lPniASHLNCWrlPXnXvPQTgiILpFUi3kW0QzWL64lENf2+ZMZImoPcMzpFsQzqCtSnvyJDMNEozg3JJuRlA9D4HbgskLbJMFcWGcFJryCOxiPr/OsdYU6tKN0fxNuAJXLnh+fYsIz/sRJ3fk7ytmXN1xJJDNJB3JLe8sm2mcCIfMezAOh1FJFOWgXRO4gDNqhnlxKEyWGnWdDT/MVg7udOy41CFCALKaYW+uK7Pe4GRiIIULV7XWQyq1v2kB1rcdwBwwEYSQln6xiBHw+bSt1r6AvsSHLXgjlPQwP9xU1b6boYZWnD03jfVNsw2l9+s0tRr9jz87+zCTuph8D+BjfovunOUPLivneZDIR0amVNSlYzlp+Zj3pbmtIO22N2qEoa4E3L5ws0hhpebZpFLVxotc1Cmsf2JqVRUPbex0IWCPAFjNcF0vgZJuuR5frTZ4+JYbPnOW+mqEUzLKcVnER3nvinkJCGhOUTrYrh+iBzoMj2jQUwvawgLjc5YyKulb/ehbc7/eg5GqXajxy+CPbbMJgqv7HX8SSnJpoTEfofdwrZDGQCJBjkizw6eePKE1FR6YON62EtlejY1442MtJEU0y5xOqAMmCf7pshegHN9j6JsA2A5R2AHahQIQ1FSb7HqcyRytW07ckk4U8l8dkvoPw57xi4729lazJk/FjJB7QWD+isbcEsrS8jSqPEp990hosBYQgUGtoJqn9hStoRkb0nnGeOhxPeMW19F0U+XkaP8ogQ9093hguAsQNbA0Lb/JvwXTFouoAE+ZA2CB7R4LfwVZeZJOlg/tYzYm7rtDgiwV9UOTpEZiTgAVr1GgjQd1mzSMp5uaX81pVxxyGsCA8ioiYSLMR7DP/pBQv4v2KXz3V8F3RiB8X52qyR2u85aRrlAnIZGTzNTP1RSqlGGcb41WrC6Ncq7igFDjLr6xQGlfpPEqscp8t5awSN4ygIgOHDFjvHdLV48nRBfPlM/U9Zir36ZaACRQ0WBlUoDn50/gAmYM9j/+UpQ7Jt3s2EZ/vFbcfO6CWTNyf+/J/kN53ymx2kItZGAVqZASnj29ofujb4PbLIulVf5lUoQF41J2gYezzjW54r/ohwJFGd/+WEee43fXWoRmmUG/oizuQmwU1ND3j4lcXyFbufXPeTl9neGKUIvLhLV5Nq4y0gSHoWLq4ceSZStY7EYp4+inLDQo9Zq+fl6/GIJfwh+iBR/1D1ioztUsD1DTFpnQuf6TneQF1tle43R/Bl3dwysdt2+85iNeiEdcCbc2cOLf+6dpQew7r9CK4Tr7LK1QfX+lAAACbixCP7a15E42Faf0OgxA2kNdwU39IZXZy5T9EzoEZo5hcUpjmmMOIZv7jQKkha+x/wecS2YPrv1v7FXgCwAABNZdI1YlFzUqmdQV/F8f8buMLgi5vYzCGn6Jt51GrwEPoDsjLR6IzKBpu3e4h/CmfwViX6i4rNvxkd6pqhEXFlDSmedwDMomksOr/1AFJmTGy5xD3Js6aH8txPH+0270zz9OOkIzmqbPPyZUSO9RpxfeVJOK9tNCKJiZhavM63vCX2ds04Y7aEsksLsIe+Ki7rLH/MzsbGzIJkIrJjNtKw2+jvujczQKEiPDxe+apJ40pSut+zM64KdQlyxDbIxhQRfU2aPC4O8mOz5z2eJf5+tCknYp8lTAmmxnH4lCAevlNa3vbsXNhU5RrCQ6HJHjeathmRHhK/sr1UMMoVuB22FRN6AsS3yEa5xskjvsjtsCaHLNM/R1HZLVCDFC0MIryvSXyDXv02v/BaUpfX9Sb9LEXxYt5t9HFJcsP8CxwtnPFyoGX41GeJeL24gpnlbzt0Cu1ov1YD5Aq1JKm8px9IhBCOTB7BSekGbHzyD4ZCCWrS6d8YlH6koSvzgVbNTKkuQOwkc20sCFxzpBbOkZftM9FZd1szSxsXF/wDL3V7/nXs3jjWNluMHt2bUlIU8s8flic2jQIIZ5vlJfxuCfTwHFpEE/5VinWsZ0gCGfGlCag0oWLs7mkzyLLDJCiGXFfC+PnliZLCalDqClGROJnMI23eF5gTPM6S8B2ZQK5ISH7ZszEW/xsTudnc82jsjJ//xti3TU7z2gv9Sb9KV1v2ZnXBTqE7SYDLmBzii2VjY5h5oi3t/rKMx/UjKg17+ZbQjjko8d33A98M1EbtY+WbWckvSFubnqg+Bgp0eVZXknvF/NyZSeu5zFaClftNGlV3eBetovpXBcSJyqqGCvGVxu9g7p+MGobk7oZ4tnTe+uhnscJhdcJSfsBqcGNeLbB78SHIQW+Zq2cK+sok7RMZnFh/o5JtrHMry/AObXfFF1ifi4UGwM8pT/QXO+hR0jagzh//mzaINvLu76SadRUDMkzSHVtp0A2lzH32xoHr3w8lsNvL35VvaRX72dQ8Y+h7uokm/zMbItXujM0SNVe028V1ShIfHzHRMn44PW0sBjz3KTINqJXHoc4as6sScKPTsEDA1jWPr9QkdnZKA9wAiT/PszqewjO44M33TSk7YAA6QAghMhijHvve/J9/D7FWCawcvKwBqOztHZLP63GBM9usVwMCV3Dv0MG2Fdffp6BMI3JqgNASfVeq5fPFC1zg4/Sw6i4EF36ncRWZjd5a+6l7vQ0pO8u8F+UAWbUfjhAPudW72rUaPAhLsUZmn9lJTPjw1jTAvJOU9dI2J3UwmMo9FcjZIyGu1XvetQQKlNKm0S29TNVLdSv3YHtCm7sEZ4sPrOXVtabgPCetjhFvkq6kO62OFJG4+qls1g0GnvN0+LXh8Zw0VrQnKmvP6VzUaHmKkKPAKk4SQSwSlB3d1BX2qvz9Exx7+9TJAS7s8iRzwfEXBoD6qKaqeeUjXWUH3/oIYLE/HL3Tgwcu0bomeudPlRecHDuOuVkYSoklW+f5lQj2jeMup6JecVzucltgT4Tlz09OXWV31gOYW/YYBAwzLiJplF2fE6lzI5Y9QiAX/P9c5oKZndBqxLMa8UIu3WN1e1ZpOc6mOf67ecKn13qlvXdLj0ETScjtNbRKhoSBnyV+pN701JK1mLGgX+tpxsmPAdib7Y9z1GFq8d/gJGlLis8wZJkpqOfsLF/H93vGH9NOeI+WZ6vPJ1lfw6GYvhYBhFcTROEImWYq+STueSndfX05C4kUJwLFLVoj25EcbThqyq6qPsFrxLyOlfMHQkwIwbfQtA6VU7gS0n5I4n4jx+YpIanvg85u09Scemoc4nVBcel9/9clmv3ewoIoQXTzIPz+O2Z2ltDOsKgJoXUPbVe1LpX+L58rOLmEtw42dOU4CJKZxFC9Gu6Ib+QO6TPfZxfSoVJ5HtGL+YbNQtHELzegmT898ETifpJteO+u90ak3fmf/BgmOc+ru7QIJDGnT202oTwmEMLanGiRWfArgbKj+l4AO1CgmrG/ngJDKRzLGuJSL5ET2eh6XE1LcuWWu6LgDQUC5aYs9Y9IYVA6XJqhuYWB+2oRZHcfV/2FpVD2jid3NbzSwoC7AuqGTlzBEcPmBe+We/JbwvaA+HoLF/fernXsROxX5Lzk18ocBlbA1OzP/OgBQr36hwI2q18SycMOLGP/qLekz6CgRwQo5TQiXY0LWUbAjqq/rJibU0lA4/sz7ucC4fm7oc4iEE3xL6UY1RPLwq1vJ4sZBZf5sVUlIhjWxdeJL/plfTGR4Rw7Sj3F1hG50AKFe/UOBIMcZfF8dr3Q8x5u9VM3Jxb/xOdv5sAwL3geS3xJ/Pi3/p83w/RuLAdfQV1oWlrVnADSBzUjngxIZphE88EI8UGl6d+NfkSqU2geZpQ874Nd8XqdocXdglW4B1juGUwSnHjaHmU9/WiCTQF+gyGKLXxFVtkXXMCRLfl+4oaZ8owXu0GmJMqm4cIvDjWZhK5AsHhTuNwcjFZ/ll6UYYQqyGPzlTqiRIKr/3Jmr/Y7/vysBQtHOYYrYBSGjeIrQMP8YjRu7k68vJ/3+rwFNyk+laWECmCQ9ednlgfWdJQNU9tuT6/UdWmHhLmxOFmmcTBZIWlOKD1D0TlX5yZX/6AVxkRE+//BlmZomQzYxDt37yl8ApsJZI836NlOfiPUkQkngFbQmvFn0/3bYOM8A7pKPC44PypUg+qjlylrRrjH8uX2J/VOhUYXjVEiiO3Qyi4gAkb3AOHEYhpW9xOBO+OuwfH5yuCLi3s+IfB8igpfJ8YIiEr3j5UG85ZvLA9nZvG+xyelD4iPd9P1sqkXsNEGHRhHvgllk6X290shIP5l2A+87vNRq80D8M2hcJZnuLHkVf4R2VcU26SoBbXkMKqUhGCQjfWaLaU4eE70urv4A6VEX4OQo8ZUbwiW6aI+ojVD9GUKVh2yY7dWLUrIHxiHHbQzLRQLN6iIK7sjJRlqAW8vSC8cKeJBUKwrM3Ub8XJC775dT5z5fWX1zs5Xnab7CSfoDnCs30FsVMqEQFl/zEUJJ/Z3Uf+0nZSHZLsb+XZ9oPNolquH+r3tz9x2+GNag7Fe4eDlPp90S5O6ZTybCqQ3DoT5KwP6GOTJN4G17boTMkyQJOEP3ISwiHXAysSmh6NR6sPeNjR88FYWBJs5MxdiZism8zoB6y6wV/ZnT2k1HyVbAS53/ldty3o6IluC34s1rWF5dbpTkwgz7s/IeemtKNhJwh+5CWEQ64GUCMoEoOSWrihmvWOjfbyGwQO1LprpYvR1wtGzgF3YDq48lttOsTA1cWqKYk2trVM0JZrzxTd9vquTec8dTSuquuCunpegqP58HhwQ1PO+ViP+vMqcCxbTS9uhivJfItnRlPA4eMALs0nmlQS3B5EDyQiwWGUeup3Ohg6jFtdkvLVkaiZqc/pEGy1/TWIZ2vw7lH+TBZ+Wg7ncPWhOYZcbBryfxyt2CCO9XJi//MO9yetC5bv6zn7KV60KQ1CD5F0VbALtFcaPkO5v74tyL2QA3jTQUAqdnJeNzuhoqbQWtq/PKCf4KJ9Fva0h8eg1gLwZjdsfqWS+LbrGZvc6LjFopiJpPZ6o/mEw40kxzyyTGbGKQ8WcelHdlgYoomsgKoUjLf529nv2yHtDYKnyepcKv9JGBeWS4D/dSsTfhxCaBsbu/p3tyNdJtQ+gqw74uoMqp5Vu8TUUMwyv2aivUB5wTxw8+RsyngMyuPKHtlWjFdg5LpPFMcPopsp0Ya12iL4cYwvG2MDPKr2HTuqjHuAABDNGDLAY1Ermdvqsi61HjvzxG/GCaojV74+ZZIJN8X7NUSd4EYO+1DgYIVQqkUdwWbyfnCdsWCF9Jfp+DCx2xDIrLjuSb/p6Rkk53NmoALvLjVu/RhZC4XhcvED/rJR/HprNsFIl2ymw/15FFPohD90NF/H72d8ti3UINwj4awxACE8Jc/kpiwnD+rjoiyvue8XyWZxkD8NXMyjpe6jMGdwAAFWCnT/Fz1qWJUMG9ER6/yLhsRiQJWbKoXe7gzBizvwuL0l+2FKUA3gWHdUyJwcCBWZnr3pTgf+l/FEGNkemTYXHstUN4sdrAuVbomUApc5fIvnwwW1Gj3Yia+MfdBlYjYwyRuND5b9SA1iWpvbuZhkIWll/rkv5FGJh63aJvorYVHMUATdyceoQevtQ58UG7FLZvyY0UUC2CWqzgepk3FQw+Nva9xICKGDVeMfexnjW3q58YIddqW0TuM7xRgQl6ZHsCUrUgkstgil8HCkZMi0giQACi0l71o+eUlP18chwqtDX9lB8k5mHOK0PSx2qx4b8CABF2/lXIBFeKg7kburiqJNk++4jKbqzKXZ9XXXY2uZA36YbBrO58AeYAD1u6Zslv83IsME03+5Xf2KnK+aHbBOJx2i6oJXpvBT9pGCsjKKhYSL7wvpSLmYGmP53VDtmZ9yt2A02zr+dym7QL3BRbHAekz65cnCK2PYmsmfEM30AlEIRj84IzUrDnjk3zwT1UV47HGktm6rnJ2JnUJJOIVoYbFkSvz+Shcs8n2RNEKlpZxB+Lx06kxZpc8Ay44kYqIpsQQRCK7pGdxJKV9iZL+USwY6I5xH26auVuHRimM08PDYoPzbtxn9mFPdFKrlGTu/TxJy/Ub8FffbXSBsbC17d2tw96+I6jy+Q6lBlEKqU4S3atsRkAy/tnKdzDO4o9pHG6sRN1pAYDS50sOuHDaOUwpvqE28axEI+/1/7HK6tUYeCWQMrEVWurvGJoqNZ7lHBCEtYEocM6r0P0eb7noj5qGQ1NK5QBw+x5VS7OvoScYgAUttEoSdB6ZQBL3V0MBj81WN+Xt/P4xMnbxI4ZvhXjMR8Ne0a4/AOFMdt49VI87h4j83X+bvmrwTqOrJTCtEGL96je9QU+kX5bDTS51g3h0F8ptePFxzA1x/HOlpib36YVWWqJPQd2CCzReqYATNPuDR0rkHG0NNd1xXVfQplLjGdoO60Gay+O52VEBDy7qxi63YxmiRLDH9ftHY0oBAlQaHD9i8JQiBx9j5BQtlKvw2EeEH+52ErK90sSqHqHy8Ac0Q/NJpJSvsFgLvKipUvtPqaE+1EJznXD2edvli+3bfc7EyAQo+XmTGbYD8hcPuqvH+9t7MMd7dmPmGZ5tYDWW+OkP6sP1wFVfypmz6RaVBwCuJOtETRM6J+EB8tJsYhvp957kct7UdUv1hjLF+JSkooBcy28zDVB6B9GfGburk2+NoyKryaIplscjAuGGjO4RU5U3IzE+HgtAk+nho0DDMJ5hLJez0de9ss9CiZ9Zi10mPQoPfYNZD9E6n0aZRwgDXfCtO81sFHFhBa6gegf0mLEv6S5rWFSgxtttGiv1TTpp4oaKgcQ5YEUTlYL34zYNKAAAAdh8Lp2GQFznDWpVy+hKm3q9cW+wFtBK8w8M0uPOb71JZrFAAn0CpD/HAH7QCV0mOED6uMngKlnaT2Qr3BrNbWtOdH/m/l8xtOWvKnwZ5GAhPBZtR+OBoiRTT2oS1gnyS7opCaL8R1G/Wo8WUp6sFDIccokSAcog/cfFABlUwQPX2lSss0ogwQ3/I0T4y3RQxCPffK/IWroXj5IlJlbOGnyL3mI6fs6WF+yP/RTzVbUuCmuQmvS4XnBKeEOrAzfoMbNCrcPT+4WIqa5m7/LGoajHGWl4ddSc/0ulxI9sYMi9eAyg+fJXohrfZQJm3Izr9t0zW+S9qezAGO+sLRccZVbd/mEHbFZam4PrIupb9piXsx9nmPFBJaVIP5LantRquPYp/VgxfAjGjXKwmoXWGlKvtkTZiCS99eA9nwYZ6LRmcJyGjlyLgFa0BJTkb3hgV9EEanXYAVRwsj0Qs6cla3ur5YVknkKhGOZmRzvQsbypl5M5ugb646hCAeNnFTwXA1YU2W2WatFzJ9xb10hfpzZYJWjs6GR4D/HcN6X3grcVE04UCMJngN2I9g/+3zui7KqGmVFPhYx363keYHv7vhWLZEklIphxDZ1+q9cBK1Hu5uto5+df0YzNr/m1w5hIMXfO+YX5aC/0WPaulDXIpEguIjh8FmydG0xYesm5TjTDzhZNdbVAoamds53hH4zWWGWxhzjgVgCDsCHbK/tEymlZgNp7VbMmHAgiA36z6XyqNS8nQ1+LBSyWiTVN3bNAnEqj3D0qwFTGAWzonFVMvNrDN8M+rkM1J27PCe6TcEDqyKWW9vZ7MGP0elhcwt1G+NDAKOsQO2uYGNsGdZ8RCzxbzLgFQT55V4yiQfx9SvLNXIQ5mpMr1TjRjUY+X86CcsR7ZlKYm1nVxLjc8Aao+5ToCS5FByjCnkV7yERWoue4prjTwBtVOZf48t/OHxd6QaPC+BPsGCNSKNoiKxuJCPZPhzF1QK628WKxCmbV+tN3Hd/jBJt3swRb1MDQen84jByMijJrR5AiyUuwCejdBF2TyW2ekIQ1nyp4gKQ3ufguEjqoQTBeDKXARaYxwtq/eej1PD4uzUqb88160NHepRAyGrd0Ygcz1+/XLbIzputAIOXVwz/rYlRgLHENCVhaD0mUlh3AAAAAAAA==';
  const INK='#121212', MUTED='#626a66', GREEN='#146a4b', BLUE='#dbe8f4', LINE='#303030';
  const mk=()=>document.createElement('canvas');
  const txt=(v)=>String(v==null?'':v);
  function box(c,x,y,w,h,fill){
    if(fill){c.fillStyle=fill;c.fillRect(x,y,w,h);}
    c.strokeStyle=LINE;c.lineWidth=.6;c.strokeRect(x+.3,y+.3,w-.6,h-.6);
  }
  function text(c,t,x,y,size=9,bold=false,align='left',color=INK){
    c.font=(bold?'bold ':'')+size+'px Arial, sans-serif';c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(txt(t),x,y);
  }
  function wrap(c,value,maxW,size,bold){
    c.font=(bold?'bold ':'')+size+'px Arial, sans-serif';
    const words=txt(value).split(/\s+/).filter(Boolean),out=[];let line='';
    for(let word of words){
      if(c.measureText(word).width>maxW){
        if(line){out.push(line);line='';}
        let piece='';
        for(const ch of word){if(piece&&c.measureText(piece+ch).width>maxW){out.push(piece);piece='';}piece+=ch;}
        word=piece;
      }
      const next=line?line+' '+word:word;
      if(line&&c.measureText(next).width>maxW){out.push(line);line=word;}else line=next;
    }
    if(line)out.push(line);return out.length?out:[''];
  }
  function fitted(c,value,x,y,w,h,size=9,bold=false,color=INK,maxLines=4){
    let lines=wrap(c,value,w-6,size,bold);
    while((lines.length>maxLines||lines.length*(size+1.5)>h-3)&&size>5.5){size-=.25;lines=wrap(c,value,w-6,size,bold);}
    if(lines.length>maxLines){lines=lines.slice(0,maxLines);lines[maxLines-1]+='…';}
    const step=size+1.5,first=y+h/2-(lines.length-1)*step/2;
    lines.forEach((line,i)=>text(c,line,x+w/2,first+i*step,size,bold,'center',color));
  }
  function leftFit(c,value,x,y,w,max=9,color=INK){
    let size=max;c.font=size+'px Arial, sans-serif';while(c.measureText(txt(value)).width>w&&size>6){size-=.25;c.font=size+'px Arial, sans-serif';}
    text(c,value,x,y,size,false,'left',color);
  }
  function dateParts(value){
    const v=txt(value),m=v.match(/^(\d{4})-(\d{2})-(\d{2})(?:\s+(\d{2}:\d{2}(?::\d{2})?))?/);
    const months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    if(!m)return [v||'-',''];
    return [Number(m[3])+' '+(months[Number(m[2])-1]||m[2])+' '+m[1],m[4]?m[4]+' WIB':''];
  }
  
function chunks(data) {
  const groups = (data.departments || [])
    .filter(g => (g.people || []).length > 0);

  const cols = groups.length
    ? groups
    : [{ title: 'Departemen', people: [] }];

  const n = Math.max(
    1,
    ...cols.map(g => g.people.length)
  );

  const pages = [];

  for (let row = 0; row < n; row += PER_PAGE) {
    pages.push({
      cols,
      row,
      bands: Math.min(PER_PAGE, n - row)
    });
  }

  return pages;
}

  function browserImage(src){
    return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src;});
  }
  async function loadSignature(p,cache,env){
    if(!p||!['APPROVED','PREVIOUSLY_APPROVED'].includes(p.status)||!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(p.signature||''))return null;
    if(!cache.has(p.signature)){
      const promise=(env.loadImage||browserImage)(p.signature).then(im=>{
        const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;
        if(iw!==900||ih!==300)return null;
        // Crop transparent margins only, keeping the original stroke proportions.
        const temp=env.createCanvas();temp.width=iw;temp.height=ih;
        const c=temp.getContext('2d');c.drawImage(im,0,0);
        const d=c.getImageData(0,0,iw,ih).data;let minX=iw,minY=ih,maxX=-1,maxY=-1;
        for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){
          const i=(y*iw+x)*4;if(d[i+3]>20&&(d[i]<240||d[i+1]<240||d[i+2]<240)){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}
        }
        if(maxX<0)return null;
        minX=Math.max(0,minX-5);minY=Math.max(0,minY-5);maxX=Math.min(iw-1,maxX+5);maxY=Math.min(ih-1,maxY+5);
        return {im,x:minX,y:minY,w:maxX-minX+1,h:maxY-minY+1};
      }).catch(()=>null);
      cache.set(p.signature,promise);
    }
    return cache.get(p.signature);
  }
  async function drawSlot(c,p,x,y,cw,cache,env){
    const DATE_H=26,SIGN_H=96,NAME_H=29,slot=DATE_H+SIGN_H+NAME_H;
    box(c,x,y,cw,DATE_H);box(c,x,y+DATE_H,cw,SIGN_H);box(c,x,y+DATE_H+SIGN_H,cw,NAME_H);
    const historical=!!p&&p.status==='PREVIOUSLY_APPROVED', signed=!!p&&(p.status==='APPROVED'||historical);
    const date=signed?dateParts(p.at):['-',''];
    fitted(c,(historical?'TTD lama: ':'Date : ')+date[0],x,y,cw,14,8,false,historical?'#a36b16':INK,2);
    if(date[1])fitted(c,date[1],x,y+13,cw,12,7.4,false,MUTED,1);
    if(!p)return slot;
    const proof=await loadSignature(p,cache,env);
    if(signed){
      const color=historical?'#9b6215':GREEN;
      const label=historical?'TTD VERSI LAMA':'APPROVED';
      const reserved=historical?32:24;
      if(proof){
        const scale=Math.min((cw-10)/proof.w,(SIGN_H-reserved)/proof.h);
        const iw=proof.w*scale,ih=proof.h*scale;
        c.drawImage(proof.im,proof.x,proof.y,proof.w,proof.h,x+(cw-iw)/2,y+DATE_H+(SIGN_H-reserved-ih)/2,iw,ih);
        fitted(c,label,x,y+DATE_H+SIGN_H-(historical?29:15),cw,14,7.8,true,color,1);
      }else{
        fitted(c,label,x,y+DATE_H+14,cw,20,8.2,true,color,2);
        fitted(c,'Bukti TTD tidak tersedia / tidak valid',x,y+DATE_H+35,cw,30,7.5,false,'#a34520',3);
      }
      if(historical)fitted(c,'KONFIRMASI ULANG',x,y+DATE_H+SIGN_H-15,cw,14,7.2,true,color,1);
    }else{
      fitted(c,'MENUNGGU',x,y+DATE_H+37,cw,22,8,false,MUTED,1);
    }
    fitted(c,p.name||'',x,y+DATE_H+SIGN_H,cw,NAME_H,8.7,true,INK,3);
    return slot;
  }
  async function renderPages(data,opts={}){
    const env={createCanvas:opts.createCanvas||mk,loadImage:opts.loadImage||browserImage};
    const pages=chunks(data), result=[],cache=new Map();
    let logo=null, defaultLogo=false;
    // Prefer a configured same-origin company logo; otherwise use the original user-supplied BSS asset.
    if(opts.logoUrl&&/^([A-Za-z0-9_.\/-]+\.(png|jpe?g|webp))$/i.test(opts.logoUrl)&&!opts.logoUrl.startsWith('/')&&!opts.logoUrl.includes('..')){
      try{logo=await env.loadImage(opts.logoUrl);}catch(_){}
    }
    if(!logo){try{logo=await env.loadImage(BSS_LOGO_DATA_URL);defaultLogo=true;}catch(_){}}
    for(let pi=0;pi<pages.length;pi++){
      const {cols,row,bands}=pages[pi];
      const SLOT=151,HEAD=185,H=HEAD+bands*SLOT+58;
      const cv=env.createCanvas();cv.width=Math.round(W*SCALE);cv.height=Math.round(H*SCALE);
      const c=cv.getContext('2d');c.scale(SCALE,SCALE);c.fillStyle='#fff';c.fillRect(0,0,W,H);
      const x=1,y=1,w=W-2,logoW=92,metaW=173,topH=27,formH=27,titleH=28;
      box(c,x,y,logoW,topH+formH);
      if(logo){
        const lw=logo.naturalWidth||logo.width,lh=logo.naturalHeight||logo.height;
        if(lw&&lh){
          const logoH=defaultLogo?36:topH+formH-6;
          const scale=Math.min((logoW-6)/lw,logoH/lh);
          c.drawImage(logo,x+(logoW-lw*scale)/2,y+3+(logoH-lh*scale)/2,lw*scale,lh*scale);
          if(defaultLogo)fitted(c,'PT BINA SARANA SUKSES',x,y+39,logoW,14,6.4,true,INK,2);
        }
      }else{
        text(c,'BSS',x+logoW/2,y+18,25,true,'center','#bc2527');
        fitted(c,'PT BINA SARANA SUKSES',x,y+31,logoW,19,6.5,true,INK,2);
      }
      box(c,x+logoW,y,w-logoW,topH,BLUE);
      fitted(c,'INTEGRATED BSS EXCELLENT SYSTEM',x+logoW,y,w-logoW,topH,13,true);
      box(c,x+logoW,y+topH,w-logoW-metaW,formH);
      fitted(c,'FORM',x+logoW,y+topH,w-logoW-metaW,formH,12,true);
      box(c,x,y+topH+formH,w-metaW,titleH);
      fitted(c,data.isHistory?'APPROVAL SHEET — ARSIP VERSI SEBELUMNYA':'APPROVAL SHEET',x,y+topH+formH,w-metaW,titleH,13,true);
      const f=data.form||{}, meta=[['No. Dok',f.number],['Revisi',f.revision],['Tanggal',f.date],['Halaman',(pi+1)+' dari '+pages.length]];
      const mx=x+w-metaW,mh=(formH+titleH)/4;
      meta.forEach(([label,value],i)=>{
        box(c,mx,y+topH+i*mh,57,mh);box(c,mx+57,y+topH+i*mh,metaW-57,mh);
        leftFit(c,label,mx+3,y+topH+(i+.5)*mh,52,8);
        leftFit(c,': '+txt(value),mx+60,y+topH+(i+.5)*mh,metaW-62,8);
      });
      const descY=y+topH+formH+titleH;box(c,x,descY,w,54);
      leftFit(c,'Description',x+5,descY+17,74,9);
      leftFit(c,': '+txt(f.description),x+87,descY+17,w-95,9);
      leftFit(c,'Nomor',x+5,descY+35,74,9);
      leftFit(c,': '+txt(f.skNumber),x+87,descY+35,w-95,9);
      const gridY=descY+54,requestCol=1,cw=w/(cols.length+requestCol);
      box(c,x,gridY,cw,48);fitted(c,'REQUEST BY',x,gridY,cw,48,9,true);
      box(c,x+cw,gridY,w-cw,15);fitted(c,'APPROVED BY',x+cw,gridY,w-cw,15,9,true);
      cols.forEach((g,i)=>{const xx=x+(i+1)*cw;box(c,xx,gridY+15,cw,33);fitted(c,g.title,xx,gridY+15,cw,33,9,true,INK,3);});
      for(let r=0;r<bands;r++){
        const yy=gridY+48+r*SLOT;
        // Requestor is displayed once per page; remaining bands stay genuinely blank.
        await drawSlot(c,r===0?data.request:null,x,yy,cw,cache,env);
        for(let i=0;i<cols.length;i++)await drawSlot(c,(cols[i].people||[])[row+r]||null,x+(i+1)*cw,yy,cw,cache,env);
      }
      const endY=gridY+48+bands*SLOT;
      leftFit(c,'Data per: '+txt(data.generatedAt),x+3,endY+13,w-6,8,MUTED);
      const warning=data.isHistory?'ARSIP SK '+txt(data.historyVersionLabel)+' — Tanda tangan ini bukan persetujuan SK aktif.':data.versionChanged?'PERHATIAN: dokumen telah berubah; approval yang tercatat perlu ditinjau terhadap versi SK.':data.requestorMissing?'Requestor belum ditemukan secara unik di Master; tanggal dan tanda tangan tetap kosong.':'';
      if(warning)leftFit(c,warning,x+3,endY+28,w-6,8,'#a34520');
      if(!data.isHistory&&data.previousApproved)leftFit(c,'TTD VERSI LAMA = bukti persetujuan sebelumnya; belum menyetujui SK aktif. Konfirmasi ulang diperlukan.',x+3,endY+(warning?42:28),w-6,8,'#9b6215');
      result.push(cv);
    }
    return result;
  }
  // Serialize a standard PDF with one high-resolution JPEG XObject per A3 landscape page.
  // No backend export service, no external SDK, and no signature data sent elsewhere.
  function jpegBytes(canvas){
    const b64=canvas.toDataURL('image/jpeg',.94).split(',')[1],bin=atob(b64),out=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);
    return out;
  }
  function pdfBytes(canvases){
    if(!canvases.length)throw Error('Approval Sheet kosong.');
    const encoder=new TextEncoder(),parts=[],offsets=[0];let length=0;
    function append(v){const b=typeof v==='string'?encoder.encode(v):v;parts.push(b);length+=b.length;}
    function obj(id,body){offsets[id]=length;append(id+' 0 obj\n');if(Array.isArray(body))body.forEach(append);else append(body);append('\nendobj\n');}
    append('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
    obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
    const kids=canvases.map((_,i)=>(3+i*3)+' 0 R').join(' ');
    obj(2,'<< /Type /Pages /Count '+canvases.length+' /Kids ['+kids+'] >>');
    for(let i=0;i<canvases.length;i++){
      const cv=canvases[i],page=3+i*3,content=page+1,image=page+2;
      const margin=20,width=PAGE_W-2*margin,height=Math.min(PAGE_H-2*margin,width*cv.height/cv.width);
      const actualWidth=height*cv.width/cv.height,dx=(PAGE_W-actualWidth)/2,dy=PAGE_H-margin-height;
      const stream='q\n'+actualWidth.toFixed(3)+' 0 0 '+height.toFixed(3)+' '+dx.toFixed(3)+' '+dy.toFixed(3)+' cm\n/Im0 Do\nQ\n';
      obj(page,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PAGE_W+' '+PAGE_H+'] /Resources << /XObject << /Im0 '+image+' 0 R >> >> /Contents '+content+' 0 R >>');
      obj(content,['<< /Length '+encoder.encode(stream).length+' >>\nstream\n',stream,'endstream']);
      const bytes=jpegBytes(cv);
      obj(image,['<< /Type /XObject /Subtype /Image /Width '+cv.width+' /Height '+cv.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n',bytes,'\nendstream']);
    }
    const xref=length,count=3+canvases.length*3;
    append('xref\n0 '+count+'\n0000000000 65535 f \n');
    for(let id=1;id<count;id++)append(String(offsets[id]).padStart(10,'0')+' 00000 n \n');
    append('trailer\n<< /Size '+count+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
    const all=new Uint8Array(length);let at=0;for(const p of parts){all.set(p,at);at+=p.length;}return all;
  }
  function save(canvases,generatedAt,historyVersion){
    const bytes=pdfBytes(canvases),file=new Blob([bytes],{type:'application/pdf'}),url=URL.createObjectURL(file);
    const a=document.createElement('a'),stamp=String(generatedAt||'').slice(0,10).replace(/[^0-9-]/g,'');
    a.href=url;a.download='Approval_Sheet_Komite_K3'+(historyVersion?'_ARSIP_'+String(historyVersion).replace(/[^0-9]/g,''):'')+(stamp?'_'+stamp:'')+'.pdf';
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
  }
  root.K3ApprovalSheet={renderPages,pdfBytes,save};
})(typeof window!=='undefined'?window:globalThis);

