<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class StudentReportExport implements WithMultipleSheets
{
    protected $data;

    public function __construct(array $data)
    {
        $this->data = $data;
    }

    public function sheets(): array
    {
        $sheets = [
            new StudentInfoSheet($this->data['student_info']),
            new AcademicPerformanceSheet($this->data['academic_performance']),
            new AttendanceSheet($this->data['attendance']),
            new FinancialSheet($this->data['financial']),
        ];

        return $sheets;
    }
}
