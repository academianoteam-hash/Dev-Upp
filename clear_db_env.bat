@echo off
set DB_CONNECTION=
set DB_DATABASE=
set DB_USERNAME=
set DB_PASSWORD=
set DB_CONNECTION
set DB_DATABASE
set DB_USERNAME
set DB_PASSWORD
php -r "var_dump(getenv('DB_CONNECTION')); var_dump(getenv('DB_DATABASE')); var_dump(getenv('DB_USERNAME')); var_dump(getenv('DB_PASSWORD'));"