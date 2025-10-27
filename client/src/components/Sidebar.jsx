import { useNavigate, useLocation } from "react-router-dom";

const items = [
    { id: 1, name: 'Dashboard', link: '/dashboard' },
    { id: 2, name: 'Sales', link: '/sales' },
    { id: 3, name: 'Products', link: '/products' },
    { id: 5, name: 'Reports', link: '/reports' },
    { id: 6, name: 'Settings', link: '/settings' },
]

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;

    const handleClick = (item) => {
        console.log(`Clicked on ${item.name}`);
        navigate(item.link);
    }

    return (
        <div className="w-1/5 bg-[#f6f7eb] inline-block p-4 align-top" style={{ height: "90vh" }} >
            <div className='bg-white rounded-md  py-6 shadow-md shadow-neutral-700 h-full select-none' >
                <h1 className='text-center font-bold mb-4 transition-all duration-700'>Menu</h1>
                {items.map((item) => (
                    <li key={item.id}
                        className={`list-none p-2 m-2 rounded-md  
                            ${item.link === currentPath ? 'shadow-md shadow-neutral-400 bg-neutral-100 border border-neutral-400' : ''} hover:bg-gray-200 cursor-pointer text-center`}
                        onClick={() => handleClick(item)}
                    >
                        {item.name}


                    </li>
                ))}
            </div>
        </div >
    )
}

export default Sidebar