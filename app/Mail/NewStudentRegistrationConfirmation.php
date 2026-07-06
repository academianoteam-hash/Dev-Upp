<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewStudentRegistrationConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public array $studentData;

    public function __construct(array $studentData)
    {
        $this->studentData = $studentData;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: '✅ تم استلام طلب تسجيلك - Dev-Up Academy',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.student_registration_confirmation',
            with: ['data' => $this->studentData],
        );
    }
}
