<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AttendanceToken extends Model
{
    protected $fillable = [
        'session_id',
        'teacher_subnet',
        'is_open',
        'opened_at',
        'closed_at',
    ];

    protected $casts = [
        'is_open' => 'boolean',
        'opened_at' => 'datetime',
        'closed_at' => 'datetime',
    ];

    /**
     * Get the session associated with the token.
     */
    public function session()
    {
        return $this->belongsTo(Session::class);
    }
}
