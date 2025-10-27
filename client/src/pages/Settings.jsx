import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

const Settings = () => {
    return (
        <div>
            <Header />
            <Sidebar />
            <div className='inline-block bg-white w-4/5 m-0 p-0'
                style={{ height: '90vh' }}
            >
                <div className='container bg-[#f6f7eb] h-full rounded-xl shadow-md shadow-neutral-700 p-8'>

                    <h1 className='text-3xl font-bold'>Welcome to the Settings</h1>
                </div>
            </div>
        </div>
    )
}

export default Settings