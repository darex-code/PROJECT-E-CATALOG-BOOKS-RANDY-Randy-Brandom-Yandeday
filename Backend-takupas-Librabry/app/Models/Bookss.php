<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Bookss extends Model
{
    use HasFactory;

    protected $table = 'bookss';

    protected $fillable = [
        'title',
        'author',
        'publisher',
        'year',
        'genre',
        'serial_number',
        'description',
        'stock',
        'price',
        "cover_url",
    ];
}
