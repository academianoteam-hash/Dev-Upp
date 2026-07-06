@echo off
set DB_CONNECTION=
set DB_DATABASE=
set DB_USERNAME=
set DB_PASSWORD=
echo DB_CONNECTION=%DB_CONNECTION%
echo DB_DATABASE=%DB_DATABASE%
echo DB_USERNAME=%DB_USERNAME%
echo DB_PASSWORD=%DB_PASSWORD%
php artisan env
php artisan tinker --execute="echo env('DB_CONNECTION'); echo PHP_EOL; echo config('database.default'); echo PHP_EOL;"