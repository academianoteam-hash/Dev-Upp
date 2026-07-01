import React, { useState, useRef, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function GroupsChat({ group }) {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState('');
    const [file, setFile] = useState(null);
    const [sending, setSending] = useState(false);
    const [lastId, setLastId] = useState(null);
    const bottomRef = useRef();

    const fetchMessages = async (initial = false) => {
        const url = initial
            ? `/groups/${group.group_id}/chat/messages`
            : `/groups/${group.group_id}/chat/messages?last_message_id=${lastId || ''}`;
        const res = await fetch(url);
        const msgs = await res.json();
        if (initial) {
            setMessages(msgs);
            if (msgs.length) setLastId(msgs[msgs.length - 1].id);
        } else if (msgs.length) {
            setMessages(prev => [...prev, ...msgs]);
            setLastId(msgs[msgs.length - 1].id);
        }
    };

    useEffect(() => { fetchMessages(true); }, []);
    useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
    useEffect(() => {
        const t = setInterval(() => fetchMessages(false), 5000);
        return () => clearInterval(t);
    }, [lastId]);

    const send = async (e) => {
        e.preventDefault(); if (!text && !file) return;
        setSending(true);
        const fd = new FormData();
        if (text) fd.append('message', text);
        if (file) fd.append('file', file);
        fd.append('_token', document.querySelector('meta[name="csrf-token"]')?.content || '');
        await fetch(`/groups/${group.group_id}/chat`, { method: 'POST', body: fd });
        setText(''); setFile(null); setSending(false);
        fetchMessages(true);
    };

    const timeStr = (ts) => ts ? new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

    return (
        <AuthenticatedLayout>
            <Head title={`Chat — ${group.group_name}`} />
            <div className="d-flex flex-column" style={{ height: '100vh' }}>
                {/* Header */}
                <div className="px-4 py-3 bg-white border-bottom d-flex align-items-center gap-3 shadow-sm">
                    <button onClick={() => window.history.back()} className="btn btn-light border rounded-pill btn-sm px-3">
                        <i className="fas fa-arrow-left"></i>
                    </button>
                    <div>
                        <h6 className="fw-bold mb-0"><i className="fas fa-comments text-primary me-2"></i>{group.group_name}</h6>
                        <small className="text-muted">Group Chat</small>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-grow-1 overflow-auto p-4 bg-light" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {messages.map((m, i) => {
                        const isMe = m.user_id === (window.__inertia?.page?.props?.auth?.user?.id);
                        return (
                            <div key={i} className={`d-flex ${isMe ? 'justify-content-end' : 'justify-content-start'}`}>
                                <div className={`rounded-4 p-3 shadow-sm ${isMe ? 'bg-primary text-white' : 'bg-white'}`}
                                    style={{ maxWidth: '70%' }}>
                                    {!isMe && <p className="fw-bold mb-1 small" style={{ opacity: 0.7 }}>{m.user?.username || 'User'}</p>}
                                    {m.message && <p className="mb-1">{m.message}</p>}
                                    {m.file_name && (
                                        <a href={`/groups/${group.group_id}/chat/download/${m.id}`}
                                            className={`small ${isMe ? 'text-white' : 'text-primary'}`}>
                                            <i className="fas fa-paperclip me-1"></i>{m.file_name}
                                        </a>
                                    )}
                                    <p className="mb-0 small mt-1" style={{ opacity: 0.6 }}>{timeStr(m.created_at)}</p>
                                </div>
                            </div>
                        );
                    })}
                    <div ref={bottomRef} />
                </div>

                {/* Input */}
                <div className="bg-white border-top p-3">
                    <form onSubmit={send} className="d-flex gap-2 align-items-center">
                        <input type="file" id="chat-file" className="d-none" onChange={e => setFile(e.target.files[0])} />
                        <label htmlFor="chat-file" className="btn btn-light border rounded-pill btn-sm px-3 mb-0">
                            <i className="fas fa-paperclip"></i>
                        </label>
                        <input type="text" className="form-control rounded-pill border-0 bg-light px-4"
                            placeholder="Type a message..." value={text} onChange={e => setText(e.target.value)} />
                        {file && <span className="text-muted small">{file.name}</span>}
                        <button type="submit" className="btn btn-primary rounded-pill px-4" disabled={sending}>
                            <i className="fas fa-paper-plane"></i>
                        </button>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
