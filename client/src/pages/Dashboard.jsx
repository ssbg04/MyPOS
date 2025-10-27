import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { useNavigate, useLocation } from 'react-router-dom'

const cashiers = [
    { id: 1, name: 'Shop 1', link: '/cashier-pos' },
    { id: 2, name: 'Shop 2', link: '/cashier-pos' },
    { id: 3, name: 'Shop 3', link: '/cashier-pos' },
]

const Dashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;

    const handleClick = cashiers => () => {
        navigate(cashiers.link);
    }

    return (
        <div>
            <Header />
            <Sidebar />
            <div className='inline-block bg-white w-4/5 m-0 p-0'
                style={{ height: '90vh' }}
            >
                <div className='container m-0 bg-[#f6f7eb] h-full rounded-md shadow-md shadow-neutral-700 p-8'>

                    <h1 className='text-3xl font-bold'>Dashboard</h1>
                    <div className='m-4 h-[85%] bg-white flex rounded-md shadow-md shadow-neutral-700 p-4'>
                        {/* Dashboard content goes here */}

                        {cashiers.map((cashier) => (
                            <div key={cashier.id} className='bg-neutral-300 h-[40%] w-[40%] flex items-center justify-center rounded-md hover:bg-neutral-400 cursor-pointer m-4'
                                onClick={handleClick(cashier)}>
                                <span className='font-semibold text-lg'>{cashier.name}</span>
                            </div>
                        ))}

                    </div>
                </div>
            </div>

        </div>
    )
}

export default Dashboard