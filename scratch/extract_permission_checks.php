<?php
$dir = __DIR__ . '/../app';
$perms = [];
$rii = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($dir));
foreach ($rii as $file) {
    if ($file->isDir()) continue;
    if ($file->getExtension() !== 'php') continue;
    $content = file_get_contents($file->getPathname());
    if (preg_match_all('/permission:\s*([\w_-]+)/', $content, $matches)) {
        foreach ($matches[1] as $perm) {
            $perms[$perm] = true;
        }
    }
    if (preg_match_all('/hasPermissionTo\(\s*["\']([\w_-]+)["\']/', $content, $matches2)) {
        foreach ($matches2[1] as $perm) {
            $perms[$perm] = true;
        }
    }
}
foreach (array_keys($perms) as $perm) {
    echo $perm . "\n";
}
