<?php

namespace App\Http\Controllers;

use App\Models\Peminjaman;
use App\Models\Book;
use Illuminate\Http\Request;

class PeminjamanController extends Controller
{
    // Pinjam buku
    public function store(Request $request)
    {
        $request->validate([
            'book_id' => 'required|exists:books,id',
        ]);

        $peminjaman = Peminjaman::create([
            'user_id' => $request->user()->id,
            'book_id' => $request->book_id,
            'tanggal_pinjam' => now(),
            'status' => 'dipinjam',
        ]);

        return response()->json($peminjaman, 201);
    }

    // Kembalikan buku
    public function kembali($id)
    {
        $peminjaman = Peminjaman::findOrFail($id);
        $peminjaman->update([
            'tanggal_kembali' => now(),
            'status' => 'dikembalikan',
        ]);

        return response()->json($peminjaman);
    }

    // Lihat daftar peminjaman user
    public function index(Request $request)
    {
        $data = Peminjaman::where('user_id', $request->user()->id)
                ->with('book')
                ->get();

        return response()->json($data);
    }

    
}
