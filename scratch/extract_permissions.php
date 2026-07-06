<?php
$dir = __DIR__ . '/../routes';
$perms = [];
$rii = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($dir));
foreach ($rii as $file) {
    if ($file->isDir()) continue;
    if ($file->getExtension() !== 'php') continue;
    $content = file_get_contents($file->getPathname());
    if (preg_match_all('/permission:([^\)\"\'\s]+)/', $content, $matches)) {
        foreach ($matches[1] as $perm) {
            $perms[$perm] = true;
        }
    }
}
foreach (array_keys($perms) as $perm) {
    echo $perm . "\n";
}
