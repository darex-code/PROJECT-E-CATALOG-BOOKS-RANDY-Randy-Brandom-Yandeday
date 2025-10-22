<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $req)
    {

        $data = $req->validate([
            'name'=>'required|string',
            'email'=>'required|email|unique:users',
            'password'=>'required|min:6',
        ]);

        $user = User::create([
            'name'=>$data['name'],
            'email'=>$data['email'],
            'password'=>bcrypt($data['password']),
        ]);


        $token = $user->createToken('api_token')->plainTextToken;

        return response()->json([
            'user'=>$user,
            'token'=>$token,

        ], 201);
    }

    public function login(Request $req){
        $req->validate((['email'=>'required|email','password'=>'required']));

        $user = User::where('email', $req->email)->first();

        if (! $user || ! Hash::check($req->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect. ']
            ]);
        }

        $token = $user->createToken('api_token')->plainTextToken;

        return response()->json(['token'=>$token,'user'=>$user]);
    }

    public function user(Request $req)
    {
        return $req->user();
    }
}
