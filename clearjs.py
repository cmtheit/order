import os

src_roots = ['src']
clear_targets = ['.js', '.map']

for src_root in src_roots:
    for dirn, dirns, filens in os.walk(src_root):
         for filen in filens:
            for target in clear_targets:
                if filen.endswith(target):
                    os.remove(f'{dirn}/{filen}')