<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Message;

class MessageController extends Controller
{
    public function index()
    {
        return Message::with('user')->latest()->take(20)->get()->reverse();
    }

    public function store(Request $request)
    {
        $request->validate(['message' => 'required|string']);
        $message = Message::create([
            'user_id' => auth()->id(),
            'message' => $request->message,
        ]);

        // Broadcast event
        broadcast(new \App\Events\MessageSent($message->load('user')))->toOthers();

        return $message;
    }
}
