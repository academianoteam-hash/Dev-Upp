import React from 'react';
import { Link } from '@inertiajs/react';

export default function Pagination({ links }) {
    if (links.length <= 3) return null;

    return (
        <div className="d-flex justify-content-center mt-4">
            <nav aria-label="Page navigation">
                <ul className="pagination shadow-sm rounded-pill overflow-hidden">
                    {links.map((link, key) => (
                        <li
                            key={key}
                            className={`page-item ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}
                        >
                            <Link
                                className="page-link px-3 py-2 border-0"
                                href={link.url || '#'}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                preserveScroll
                                aria-disabled={!link.url}
                                style={link.active ? { backgroundColor: '#4e73df', color: '#fff' } : { color: '#4e73df' }}
                            />
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}
