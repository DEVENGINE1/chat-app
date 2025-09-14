<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Message;

class MessageController extends Controller
{
    //
    public function index()
    {
        $messages = Message::with('user')->latest()->take(20)->get()->reverse();
        return Inertia::render('Chat', ['messages' => $messages]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'message' => 'required|string|max:1000',
        ]);

        $message = new Message(
            [
                'user_id' => auth()->id(),
                'message' => $request->message,
            ]
        );
        broadcast(new \App\Events\MessageSent($message->load('user')))->toOthers();
        
        // $message->user_id = auth()->id();
        // $message->message = $request->message;
        // $message->save();

        return redirect()->back();
    }
}
