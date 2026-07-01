import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import axios from 'axios';

export default function Create({ courses, teachers, students, rooms, group, isUpgrade, waitingGroup }) {
    const { data, setData, post, processing, errors } = useForm({
        group_name: group?.group_name ? `${group.group_name} - Upgraded` : '',
        course_id: group?.course_id || '',
        subcourse_id: group?.subcourse_id || '',
        teacher_id: group?.teacher_id || '',
        start_date: '',
        end_date: '',
        price: group?.price || 0,
        teacher_percentage: group?.teacher_percentage || 1,
        schedule: group?.schedule || '',
        is_online: group?.is_online || false,
        room_id: '',
        day_of_week: '',
        start_time: '12:00',
        end_time: '14:00',
        students: group?.students?.map(s => s.student_id) || [],
    });

    const [subcourses, setSubcourses] = useState([]);
    const [subcourseLoading, setSubcourseLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [isManualName, setIsManualName] = useState(false);

    useEffect(() => {
        if (data.course_id) {
            setSubcourseLoading(true);
            axios.get(`/groups/get-subcourses/${data.course_id}`)
                .then(res => {
                    setSubcourses(Array.isArray(res.data.subcourses) ? res.data.subcourses : []);
                    setSubcourseLoading(false);
                })
                .catch(() => {
                    setSubcourses([]);
                    setSubcourseLoading(false);
                });
        } else {
            setSubcourses([]);
        }
    }, [data.course_id]);

    useEffect(() => {
        if (!isManualName) {
            const course = courses.find(c => c.course_id == data.course_id);
            const subcourse = subcourses.find(s => s.subcourse_id == data.subcourse_id);

            let newName = '';
            if (course) {
                newName = course.course_name;
                if (subcourse) {
                    newName += ` - ${subcourse.subcourse_name || `Part ${subcourse.subcourse_number}`}`;
                }

                const details = [];
                if (data.day_of_week) details.push(data.day_of_week.charAt(0).toUpperCase() + data.day_of_week.slice(1));
                if (data.start_time) details.push(`@ ${data.start_time}`);
                if (data.start_date) details.push(`- ${data.start_date}`);

                if (details.length > 0) {
                    newName += ` (${details.join(' ')})`;
                }
            }
            setData('group_name', newName);
        }
    }, [data.course_id, data.subcourse_id, data.day_of_week, data.start_time, data.start_date, subcourses, courses, isManualName]);

    const handleSelectAll = () => {
        setData('students', students.map(s => s.student_id));
    };

    const handleSelectNone = () => {
        setData('students', []);
    };

    const toggleStudent = (studentId) => {
        const current = [...data.students];
        const index = current.indexOf(studentId);
        if (index > -1) {
            current.splice(index, 1);
        } else {
            current.push(studentId);
        }
        setData('students', current);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('groups.store'));
    };

    const filteredStudents = students.filter(s =>
        s.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.user?.username?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <AuthenticatedLayout>
            <Head title={isUpgrade ? "Upgrade Group" : "Create Group"} />

            <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom theme-border">
                <div>
                    <h1 className="h3 fw-bold mb-1 theme-text-main">
                        {isUpgrade ? (
                            <><i className="fas fa-level-up-alt me-2 text-primary"></i>Upgrade Group: {group.group_name}</>
                        ) : (
                            <><i className="fas fa-plus-circle me-2 text-primary"></i>Create New Group</>
                        )}
                    </h1>
                    <p className="text-muted small mb-0">Fill in the details to establish a new educational group.</p>
                </div>
                <div>
                    <Link href={route('groups.index')} className="btn theme-card btn-sm px-4 rounded-pill shadow-sm border theme-border theme-text-main">
                        <i className="fas fa-times me-2"></i> Cancel
                    </Link>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="row g-4">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm rounded-4 theme-card p-4 mb-4">
                            <h5 className="fw-bold mb-4 theme-text-main"><i className="fas fa-info-circle me-2 text-primary"></i>Basic Information</h5>
                            <div className="row g-3">
                                <div className="col-md-12">
                                    <label className="form-label fw-bold small theme-text-main">Group Name</label>
                                    <input
                                        type="text"
                                        className={`form-control theme-card border theme-border theme-text-main ${errors.group_name ? 'is-invalid' : ''}`}
                                        value={data.group_name}
                                        onChange={e => {
                                            setData('group_name', e.target.value);
                                            setIsManualName(!!e.target.value);
                                        }}
                                        placeholder="e.g. Beginners English - Mon/Wed"
                                    />
                                    {errors.group_name && <div className="invalid-feedback">{errors.group_name}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Course</label>
                                    <select
                                        className="form-select theme-card border theme-border theme-text-main"
                                        value={data.course_id}
                                        onChange={e => setData('course_id', e.target.value)}
                                    >
                                        <option value="" className="theme-card">Select Course</option>
                                        {courses.map(course => (
                                            <option key={course.course_id} value={course.course_id} className="theme-card">{course.course_name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Subcourse (Optional)</label>
                                    <select
                                        className="form-select theme-card border theme-border theme-text-main"
                                        value={data.subcourse_id}
                                        onChange={e => setData('subcourse_id', e.target.value)}
                                        disabled={subcourseLoading || !data.course_id}
                                    >
                                        <option value="" className="theme-card">{subcourseLoading ? 'Loading...' : 'Select Subcourse'}</option>
                                        {Array.isArray(subcourses) && subcourses.map(sub => (
                                            <option key={sub.subcourse_id} value={sub.subcourse_id} className="theme-card">{sub.display_name || sub.subcourse_name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-md-12">
                                    <label className="form-label fw-bold small theme-text-main">Teacher</label>
                                    <select
                                        className="form-select theme-card border theme-border theme-text-main"
                                        value={data.teacher_id}
                                        onChange={e => setData('teacher_id', e.target.value)}
                                    >
                                        <option value="" className="theme-card">Select Teacher</option>
                                        {teachers.map(teacher => (
                                            <option key={teacher.teacher_id} value={teacher.teacher_id} className="theme-card">{teacher.teacher_name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm rounded-4 theme-card p-4 mb-4">
                            <h5 className="fw-bold mb-4 theme-text-main"><i className="fas fa-calendar-alt me-2 text-primary"></i>Schedule & Pricing</h5>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Start Date</label>
                                    <input type="date" className="form-control theme-card border theme-border theme-text-main" value={data.start_date} onChange={e => setData('start_date', e.target.value)} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">End Date</label>
                                    <input type="date" className="form-control theme-card border theme-border theme-text-main" value={data.end_date} onChange={e => setData('end_date', e.target.value)} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Price (EGP)</label>
                                    <input type="number" className="form-control theme-card border theme-border theme-text-main" value={data.price} onChange={e => setData('price', e.target.value)} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Teacher Percentage (%)</label>
                                    <input type="number" className="form-control theme-card border theme-border theme-text-main" value={data.teacher_percentage} onChange={e => setData('teacher_percentage', e.target.value)} />
                                </div>
                                <div className="col-md-12 border-top theme-border pt-3 mt-4">
                                    <h6 className="theme-text-main">Detailed Schedule</h6>
                                    <div className="row g-2">
                                        <div className="col-md-12 mb-3">
                                            <div className="form-check form-switch">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    id="isOnlineSwitch"
                                                    checked={data.is_online}
                                                    onChange={e => setData('is_online', e.target.checked)}
                                                />
                                                <label className="form-check-label fw-bold small theme-text-main" htmlFor="isOnlineSwitch">
                                                    Online Group (No Room Required)
                                                </label>
                                            </div>
                                        </div>
                                        {!data.is_online && (
                                            <div className="col-md-4">
                                                <label className="form-label small theme-text-main">Room</label>
                                                <select className={`form-select theme-card border theme-border theme-text-main ${errors.room_id ? 'is-invalid' : ''}`} value={data.room_id} onChange={e => setData('room_id', e.target.value)}>
                                                    <option value="" className="theme-card">Select Room</option>
                                                    {rooms.map(room => <option key={room.room_id} value={room.room_id} className="theme-card">{room.room_name}</option>)}
                                                </select>
                                                {errors.room_id && <div className="invalid-feedback d-block">{errors.room_id}</div>}
                                            </div>
                                        )}
                                        <div className="col-md-4">
                                            <label className="form-label small theme-text-main">Day</label>
                                            <select className="form-select theme-card border theme-border theme-text-main" value={data.day_of_week} onChange={e => setData('day_of_week', e.target.value)}>
                                                <option value="" className="theme-card">Select Day</option>
                                                <option value="saturday" className="theme-card">Saturday</option>
                                                <option value="sunday" className="theme-card">Sunday</option>
                                                <option value="monday" className="theme-card">Monday</option>
                                                <option value="tuesday" className="theme-card">Tuesday</option>
                                                <option value="wednesday" className="theme-card">Wednesday</option>
                                                <option value="thursday" className="theme-card">Thursday</option>
                                                <option value="friday" className="theme-card">Friday</option>
                                            </select>
                                        </div>
                                        <div className="col-md-2">
                                            <label className="form-label small theme-text-main">Start</label>
                                            <input type="time" className="form-control theme-card border theme-border theme-text-main" value={data.start_time} onChange={e => setData('start_time', e.target.value)} />
                                        </div>
                                        <div className="col-md-2">
                                            <label className="form-label small theme-text-main">End</label>
                                            <input type="time" className="form-control theme-card border theme-border theme-text-main" value={data.end_time} onChange={e => setData('end_time', e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm rounded-4 theme-card p-4 h-100">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h5 className="fw-bold mb-0 theme-text-main">Students Selection</h5>
                                <span className="badge bg-primary rounded-pill">{data.students.length}</span>
                            </div>
 
                            <div className="input-group mb-3 rounded-pill overflow-hidden border theme-border">
                                <span className="input-group-text theme-card border-0"><i className="fas fa-search text-muted"></i></span>
                                <input
                                    type="text"
                                    className="form-control theme-card border-0 theme-text-main px-0"
                                    placeholder="Search students..."
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                />
                            </div>
 
                            <div className="d-flex gap-1 mb-3">
                                <button type="button" onClick={handleSelectAll} className="btn theme-badge-bg btn-sm flex-grow-1 border theme-border theme-text-main">All</button>
                                <button type="button" onClick={handleSelectNone} className="btn theme-badge-bg btn-sm flex-grow-1 border theme-border theme-text-main">None</button>
                            </div>
 
                            <div className="student-list pe-2" style={{ maxHeight: '500px', overflowY: 'auto' }}>
                                {filteredStudents.map(student => (
                                    <div
                                        key={student.student_id}
                                        className={`p-2 rounded-3 mb-2 transition cursor-pointer border ${data.students.includes(student.student_id) ? 'theme-active-item border-primary' : 'theme-badge-bg border-transparent'}`}
                                        onClick={() => toggleStudent(student.student_id)}
                                    >
                                        <div className="form-check m-0">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                checked={data.students.includes(student.student_id)}
                                                onChange={() => { }} // Handled by div click
                                            />
                                            <label className="form-check-label small fw-bold text-truncate w-100 theme-text-main">
                                                {student.student_name}
                                                <span className="d-block text-muted fw-normal smaller">{student.user?.username}</span>
                                            </label>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto pt-4 d-grid">
                                <button type="submit" className="btn btn-primary rounded-pill py-2 shadow" disabled={processing}>
                                    {processing ? 'Processing...' : (isUpgrade ? 'Complete Upgrade' : 'Create Group')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </form>

            <style dangerouslySetInnerHTML={{
                __html: `
                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-text-main { color: var(--text-main) !important; }
                .theme-border { border-color: var(--border-color) !important; }
                .theme-badge-bg { background-color: var(--bg-main) !important; }
                .theme-active-item { background-color: var(--bs-primary-bg-subtle) !important; }
                [data-bs-theme='dark'] .theme-active-item { background-color: rgba(13, 110, 253, 0.2) !important; }
                
                .smaller { font-size: 0.75rem; }
                .cursor-pointer { cursor: pointer; }
                .transition { transition: all 0.2s ease; }
                .student-list::-webkit-scrollbar { width: 4px; }
                .student-list::-webkit-scrollbar-thumb { background: #dee2e6; border-radius: 4px; }
            `}} />
        </AuthenticatedLayout>
    );
}
