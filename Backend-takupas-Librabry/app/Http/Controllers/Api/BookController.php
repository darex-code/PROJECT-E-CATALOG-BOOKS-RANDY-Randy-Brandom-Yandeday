<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Bookss;
use Illuminate\Http\Request;

class BookController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Bookss::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        if (auth()->user()->role !== 'admin') {
            return response()->json(['error' => 'Unauthorized'], 403);

        }



        $request->validate([
            'title' => 'required',
            'author' => 'required',
            'serial_number' => 'required|unique:bookss',
        ]);

        $bookss = Bookss::create($request->all());
        return response()->json($bookss, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return Bookss::findOrFail($id);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $bookss = Bookss::findOrFail($id);
        $bookss ->update($request->all());
        return response()->json($bookss, 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Bookss::destroy($id);
        return response()->json(null, 204);
    }


}
