// // src/components/Sidebar.jsx
// import { Link } from 'react-router-dom';
// import sidebarData from '../data/sidebarData';

// const Sidebar = () => (
//     <aside style={{
//         width: '200px',
//         background: '#f4f4f4',
//         padding: '1rem',
//         height: '100vh',
//         boxSizing: 'border-box'
//     }}>
//         <nav>
//             <ul style={{ listStyle: 'none', padding: 0 }}>
//                 {sidebarData.map((item, index) => (
//                     <li key={index}>
//                         <Link to={item.path}>{item.label}</Link>
//                     </li>
//                 ))}
//             </ul>
//         </nav>
//     </aside>
// );

// export default Sidebar;


import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import sidebarData from '../data/sidebarData';

const Sidebar = () => {

    const navigate = useNavigate()
    const [expanded, setExpanded] = useState(null); // Track which parent is expanded

    const toggleExpand = (index) => {
        setExpanded((prev) => (prev === index ? null : index));
    };

    const parentNavClick = (path, index) => {
        navigate(path)
        setExpanded((prev) => (prev === index ? null : index));
    };

    return (
        <aside style={{
            width: '200px',
            background: '#f4f4f4',
            padding: '1rem',
            height: '100vh',
            boxSizing: 'border-box',
            overflowY: 'auto'
        }}>
            <nav>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {sidebarData.map((item, index) => (
                        <li key={index} style={{ marginBottom: '0.5rem' }}>
                            {item.children ? (
                                <>
                                    <div
                                        onClick={() => toggleExpand(index)}
                                        style={{ cursor: 'pointer', fontWeight: 'bold' }}
                                    >
                                        {item.label}
                                    </div>
                                    {expanded === index && (
                                        <ul style={{ listStyle: 'none', paddingLeft: '1rem' }}>
                                            {item.children.map((child, childIndex) => (
                                                <li key={childIndex}>
                                                    <Link to={child.path}>{child.label}</Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </>
                            ) : (
                                <>
                                    {/* <Link to={item.path}>   {item.label}   </Link> */}
                                    <div style={{ cursor: 'pointer', fontWeight: 'bold' }} onClick={() => parentNavClick(item.path, index)} >
                                        {item.label}
                                    </div>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;

