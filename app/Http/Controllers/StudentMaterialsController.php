<?php

namespace App\Http\Controllers;

use App\Models\Session;
use App\Models\SessionMaterial;
use App\Models\Student;
use App\Models\User;
use App\Traits\StudentAccess;
use Illuminate\Support\Facades\Auth;
use App\Support\OptionalUuid;

class StudentMaterialsController extends Controller
{
    use StudentAccess;

    // Show all materials accessible to the authenticated student
    public function index()
    {
        $user = $this->requireStudentOrAdmin();
        $student = $this->currentStudent();

        if (! $student && ! $user->isAdmin()) {
            abort(403);
        }

        // Get group ids the student belongs to
        $groupIds = $student ? $student->groups()->pluck('groups.group_id')->toArray() : [];

        // Sorting
        $sort = request()->query('sort', 'latest');
        $query = SessionMaterial::with(['session.group', 'uploader'])->whereHas('session', function ($q) use ($groupIds) {
            $q->whereIn('group_id', $groupIds);
        });

        if ($sort === 'oldest') {
            $query->orderBy('created_at', 'asc');
        } elseif ($sort === 'name') {
            $query->orderBy('original_name', 'asc');
        } else {
            $query->orderBy('created_at', 'desc');
        }

        // Paginate results
        $materials = $query->paginate(15)->withQueryString();

        return \Inertia\Inertia::render('Materials/Index', [
            'materials' => $materials,
            'sort' => $sort,
        ]);
    }

    // Show materials for a particular session to a student
    public function sessionMaterials($sessionId)
    {
        $this->requireStudent();
        $student = $this->requireStudentProfile();

        $session = OptionalUuid::applyIdOrUuidFilter(Session::with('group'), 'session_id', 'sessions', $sessionId)->firstOrFail();

        // Check membership
        $isMember = $student->groups()->where('groups.group_id', $session->group_id)->exists();
        if (! $isMember) {
            abort(403);
        }

        $materials = $session->materials()->orderBy('created_at', 'desc')->get();
        
        // Fetch ready videos for this session
        $videos = \Illuminate\Support\Facades\DB::table('videos')
            ->where('session_id', $session->session_id)
            ->where('status', 'ready')
            ->orderBy('created_at', 'desc')
            ->get();

        return \Inertia\Inertia::render('Materials/Session', [
            'materials' => $materials,
            'videos' => $videos,
            'session' => $session,
        ]);
    }
}
