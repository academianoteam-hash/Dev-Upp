import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import axios from 'axios';

export default function Edit({ group, courses, teachers, students, rooms }) {
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return '';
        return date.toISOString().split('T')[0];
    };

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        group_name: group.group_name || '',
        course_id: group.course_id || '',
        subcourse_id: group.subcourse_id || '',
        teacher_id: group.teacher_id || '',
        start_date: formatDate(group.start_date),
        end_date: formatDate(group.end_date),
        price: group.price || 0,
        teacher_percentage: group.teacher_percentage || 1,
        schedule: group.schedule || '',
        is_online: group.is_online || false,
        room_id: group.room_id || '',
        day_of_week: group.day_of_week || '',
        start_time: group.start_time || '12:00',
        end_time: group.end_time || '14:00',
        students: group.students?.map(s => s.student_id) || [],
    });

    const [isAutoNaming, setIsAutoNaming] = useState(false); // Default to false for Edit screen to respect existing name

    const [subcourses, setSubcourses] = useState([]);
    const [subcourseLoading, setSubcourseLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (data.course_id) {
            setSubcourseLoading(true);
            axios.get(`/groups/get-subcourses/${data.course_id}`)
                .then(res => {
                    const fetchedSubcourses = res.data.subcourses || [];
                    setSubcourses(Array.isArray(fetchedSubcourses) ? fetchedSubcourses : []);
                    setSubcourseLoading(false);
                })
                .catch(err => {
                    console.error('Error fetching subcourses:', err);
                    setSubcourses([]);
                    setSubcourseLoading(false);
                });
        } else {
            setSubcourses([]);
        }
    }, [data.course_id]);

    useEffect(() => {
        if (!isAutoNaming) return;

        const course = courses.find(c => c.course_id == data.course_id);
        const subcourse = subcourses.find(s => s.subcourse_id == data.subcourse_id);

        if (course) {
            let name = course.course_name;
            if (subcourse) {
                name += ` - ${subcourse.display_name || subcourse.subcourse_name}`;
            }

            if (data.day_of_week || data.start_time || data.start_date) {
                const details = [];
                if (data.day_of_week) details.push(data.day_of_week);
                if (data.start_time) details.push(`@ ${data.start_time}`);
                if (data.start_date) details.push(`- ${data.start_date}`);

                if (details.length > 0) {
                    name += ` (${details.join(' ')})`;
                }
            }
            setData('group_name', name);
        }
    }, [data.course_id, data.subcourse_id, data.day_of_week, data.start_time, data.start_date, subcourses, isAutoNaming]);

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
        post(route('groups.update', { group: group.uuid }));
    };

    const filteredStudents = students.filter(s =>
        s.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.user?.username?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Group: ${group.group_name}`} />

            <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom theme-border">
                <div>
                    <h1 className="h3 fw-bold mb-1 theme-text-main"><i className="fas fa-edit me-2 text-primary"></i>Edit Group: {group.group_name}</h1>
                    <p className="text-muted small mb-0">Update group parameters, schedule, and student enrollment.</p>
                </div>
                <div>
                    <Link href={route('groups.show', group.uuid ?? group.group_id)} className="btn theme-card btn-sm px-4 rounded-pill shadow-sm border theme-border theme-text-main">
                        <i className="fas fa-times me-2"></i> Cancel
                    </Link>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="row g-4">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm rounded-4 theme-card p-4 mb-4">
                            <h5 className="fw-bold mb-4 theme-text-main">Basic Information</h5>
                            <div className="row g-3">
                                <div className="col-md-12">
                                    <label className="form-label fw-bold small theme-text-main">Group Name</label>
                                    <div className="input-group theme-border">
                                        <input
                                            type="text"
                                            className={`form-control theme-card border theme-border theme-text-main ${errors.group_name ? 'is-invalid' : ''}`}
                                            value={data.group_name}
                                            onChange={e => {
                                                setIsAutoNaming(false);
                                                setData('group_name', e.target.value);
                                            }}
                                        />
                                        <button
                                            type="button"
                                            className={`btn btn-outline-primary ${isAutoNaming ? 'active' : ''}`}
                                            onClick={() => setIsAutoNaming(!isAutoNaming)}
                                            title="Toggle Auto-naming"
                                        >
                                            <i className="fas fa-magic"></i>
                                        </button>
                                    </div>
                                    {errors.group_name && <div className="invalid-feedback">{errors.group_name}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Course</label>
                                    <select
                                        className={`form-select theme-card border theme-border theme-text-main ${errors.course_id ? 'is-invalid' : ''}`}
                                        value={data.course_id}
                                        onChange={e => setData('course_id', e.target.value)}
                                    >
                                        <option value="" className="theme-card">Select Course</option>
                                        {courses.map(course => (
                                            <option key={course.course_id} value={course.course_id} className="theme-card">{course.course_name}</option>
                                        ))}
                                    </select>
                                    {errors.course_id && <div className="invalid-feedback">{errors.course_id}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Subcourse (Optional)</label>
                                    <select
                                        className={`form-select theme-card border theme-border theme-text-main ${errors.subcourse_id ? 'is-invalid' : ''}`}
                                        value={data.subcourse_id}
                                        onChange={e => setData('subcourse_id', e.target.value)}
                                        disabled={subcourseLoading || !data.course_id}
                                    >
                                        <option value="" className="theme-card">{subcourseLoading ? 'Loading...' : 'Select Subcourse'}</option>
                                        {Array.isArray(subcourses) && subcourses.map(sub => (
                                            <option key={sub.subcourse_id} value={sub.subcourse_id} className="theme-card">{sub.display_name || sub.subcourse_name}</option>
                                        ))}
                                    </select>
                                    {errors.subcourse_id && <div className="invalid-feedback">{errors.subcourse_id}</div>}
                                </div>
                                <div className="col-md-12">
                                    <label className="form-label fw-bold small theme-text-main">Teacher</label>
                                    <select
                                        className={`form-select theme-card border theme-border theme-text-main ${errors.teacher_id ? 'is-invalid' : ''}`}
                                        value={data.teacher_id}
                                        onChange={e => setData('teacher_id', e.target.value)}
                                    >
                                        <option value="" className="theme-card">Select Teacher</option>
                                        {teachers.map(teacher => (
                                            <option key={teacher.teacher_id} value={teacher.teacher_id} className="theme-card">{teacher.teacher_name}</option>
                                        ))}
                                    </select>
                                    {errors.teacher_id && <div className="invalid-feedback">{errors.teacher_id}</div>}
                                </div>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm rounded-4 theme-card p-4 mb-4">
                            <h5 className="fw-bold mb-4 theme-text-main">Schedule & Pricing</h5>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Start Date</label>
                                    <input type="date" className={`form-control theme-card border theme-border theme-text-main ${errors.start_date ? 'is-invalid' : ''}`} value={data.start_date} onChange={e => setData('start_date', e.target.value)} />
                                    {errors.start_date && <div className="invalid-feedback">{errors.start_date}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">End Date</label>
                                    <input type="date" className={`form-control theme-card border theme-border theme-text-main ${errors.end_date ? 'is-invalid' : ''}`} value={data.end_date} onChange={e => setData('end_date', e.target.value)} />
                                    {errors.end_date && <div className="invalid-feedback">{errors.end_date}</div>}
                                </div>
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
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small theme-text-main">Room</label>
                                        <select className={`form-select theme-card border theme-border theme-text-main ${errors.room_id ? 'is-invalid' : ''}`} value={data.room_id} onChange={e => setData('room_id', e.target.value)}>
                                            <option value="" className="theme-card">Select Room</option>
                                            {rooms.map(room => (
                                                <option key={room.room_id} value={room.room_id} className="theme-card">{room.room_name}</option>
                                            ))}
                                        </select>
                                        {errors.room_id && <div className="invalid-feedback d-block">{errors.room_id}</div>}
                                    </div>
                                )}
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Day of Week</label>
                                    <select className={`form-select theme-card border theme-border theme-text-main ${errors.day_of_week ? 'is-invalid' : ''}`} value={data.day_of_week} onChange={e => setData('day_of_week', e.target.value)}>
                                        <option value="" className="theme-card">Select Day</option>
                                        <option value="monday" className="theme-card">Monday</option>
                                        <option value="tuesday" className="theme-card">Tuesday</option>
                                        <option value="wednesday" className="theme-card">Wednesday</option>
                                        <option value="thursday" className="theme-card">Thursday</option>
                                        <option value="friday" className="theme-card">Friday</option>
                                        <option value="saturday" className="theme-card">Saturday</option>
                                        <option value="sunday" className="theme-card">Sunday</option>
                                    </select>
                                    {errors.day_of_week && <div className="invalid-feedback">{errors.day_of_week}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Start Time</label>
                                    <input type="time" className={`form-control theme-card border theme-border theme-text-main ${errors.start_time ? 'is-invalid' : ''}`} value={data.start_time} onChange={e => setData('start_time', e.target.value)} />
                                    {errors.start_time && <div className="invalid-feedback">{errors.start_time}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">End Time</label>
                                    <input type="time" className={`form-control theme-card border theme-border theme-text-main ${errors.end_time ? 'is-invalid' : ''}`} value={data.end_time} onChange={e => setData('end_time', e.target.value)} />
                                    {errors.end_time && <div className="invalid-feedback">{errors.end_time}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Price (EGP)</label>
                                    <input type="number" className={`form-control theme-card border theme-border theme-text-main ${errors.price ? 'is-invalid' : ''}`} value={data.price} onChange={e => setData('price', e.target.value)} />
                                    {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold small theme-text-main">Teacher Percentage (%)</label>
                                    <input type="number" className={`form-control theme-card border theme-border theme-text-main ${errors.teacher_percentage ? 'is-invalid' : ''}`} value={data.teacher_percentage} onChange={e => setData('teacher_percentage', e.target.value)} />
                                    {errors.teacher_percentage && <div className="invalid-feedback">{errors.teacher_percentage}</div>}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm rounded-4 theme-card p-4 h-100">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h5 className="fw-bold mb-0 theme-text-main">Enrolled Students</h5>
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
 
                            <div className="student-list pe-2" style={{ maxHeight: '600px', overflowY: 'auto' }}>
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
                                                onChange={() => { }}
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
                                <button type="submit" className="btn btn-warning rounded-pill py-2 shadow fw-bold" disabled={processing}>
                                    {processing ? 'Saving...' : 'Update Group'}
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
