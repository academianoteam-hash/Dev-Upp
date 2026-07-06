<?php

namespace App\Support;

use Illuminate\Support\Facades\Schema;

class OptionalUuid
{
    /**
     * Add uuid to columns array if the table has the column.
     */
    public static function includeUuid(string $table, array $columns): array
    {
        try {
            if (Schema::hasColumn($table, 'uuid') && ! in_array('uuid', $columns, true)) {
                $columns[] = 'uuid';
            }
        } catch (\Exception $e) {
            // ignore
        }

        return $columns;
    }

    /**
     * Modify a query builder to filter by numeric id or uuid safely.
     * $query is expected to be a Query Builder instance.
     */
    public static function applyIdOrUuidFilter($query, string $idColumn, string $table, $value)
    {
        if (is_numeric($value)) {
            return $query->where($idColumn, $value);
        }

        try {
            if (Schema::hasColumn($table, 'uuid')) {
                return $query->where('uuid', $value);
            }
        } catch (\Exception $e) {
            // ignore
        }

        // If uuid not available, return a query that yields no results
        return $query->whereRaw('0 = 1');
    }
}
