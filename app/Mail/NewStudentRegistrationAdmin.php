<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewStudentRegistrationAdmin extends Mailable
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
            subject: '📩 طالب جديد انتسب للأكاديمية - ' . $this->studentData['full_name'],
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.new_student_admin',
            with: ['data' => $this->studentData],
        );
    }
}
