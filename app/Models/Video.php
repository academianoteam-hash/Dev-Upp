<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    use HasFactory, HasUuid;

    protected $fillable = [
        'session_id',
        'group_id',
        'title',
        'description',
        'file_path',
        'provider',
        'provider_id',
        'thumbnail_url',
        'meta_tags',
        'status',
        'duration',
        'uuid',
    ];

    protected $casts = [
        'meta_tags' => 'array',
    ];

    /**
     * Boot the model to handle automatic YouTube ID extraction.
     */
    protected static function boot()
    {
        parent::boot();

        static::saving(function ($video) {
            if ($video->provider === 'youtube' && !empty($video->file_path)) {
                $video->provider_id = static::extractYoutubeId($video->file_path);
                if (empty($video->thumbnail_url) && $video->provider_id) {
                    $video->thumbnail_url = "https://img.youtube.com/vi/{$video->provider_id}/maxresdefault.jpg";
                }
            }
        });
    }

    /**
     * Helper to extract YouTube ID from diversas URLs.
     */
    public static function extractYoutubeId($url)
    {
        preg_match("/^(?:http(?:s)?:\/\/)?(?:www\.)?(?:m\.)?(?:youtu\.be\/|youtube\.com\/(?:(?:watch)?\?(?:.*&)?v(?:i)?=|(?:embed|v|vi|user|shorts)\/))([^\?&\"'>]+)/", $url, $matches);
        return $matches[1] ?? null;
    }

    public function session()
    {
        return $this->belongsTo(Session::class, 'session_id', 'session_id');
    }

    public function group()
    {
        return $this->belongsTo(Group::class, 'group_id', 'group_id');
    }
}
