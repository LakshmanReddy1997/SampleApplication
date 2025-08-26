// // src/data/sidebarData.js
// const sidebarData = [
//     { label: 'Home', path: '/' },
//     { label: 'About', path: '/about' },
//     { label: 'Services', path: '/services' },
//     { label: 'Contact', path: '/contact' },
// ];

// export default sidebarData;



// src/data/sidebarData.js
const sidebarData = [
    {
        label: 'Dashboard',
        path: '/',
    },
    {
        label: 'About',
        path: '/about',
    },
    {
        label: 'Services',
        children: [
            { label: 'Services', path: '/services' },
            { label: 'Web Development', path: '/services/web' },
            { label: 'Mobile Development', path: '/services/mobile' },
        ],
    },
    {
        label: 'Contact',
        // path: '/contact',
        children: [
            { label: 'Contact Info', path: '/contact' },
            { label: 'Mobile Development', path: '/services/mobile' },
        ],
    },
];

export default sidebarData;
