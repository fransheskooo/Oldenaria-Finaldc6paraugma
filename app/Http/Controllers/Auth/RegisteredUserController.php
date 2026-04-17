<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use App\Services\CartService;
use Illuminate\Auth\Events\Registered;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    public function store(RegisterRequest $request, CartService $cartService)
    {
        $user = User::create([
            ...$request->safe()->only(['name', 'email', 'password']),
            'role' => 'customer',
        ]);

        event(new Registered($user));

        Auth::login($user);
        $cartService->getOrCreate($request);

        return redirect()->route('home')->with('success', 'Welcome to CaseCraft. Your account is ready.');
    }
}
