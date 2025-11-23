import { ClipboardList, DoorOpen } from 'lucide-react';  // Import icons
import CurrentDate from './CurrentDate';
import { useNavigate } from 'react-router-dom';  // Import useNavigate for redirection

const Header = ({ openModal, taskCount }) => {

    const navigate = useNavigate();  // Hook to navigate programmatically

    // Handle logout
    const handleLogout = () => {
        // Remove the token from localStorage
        localStorage.removeItem('token');

        // Redirect to the login page
        navigate('/login');
    };

    return (
        <div className='text-white p-8 px-4'>
            <div className='flex justify-between items-center'>
                <h1 className='text-lg md:text-3xl font-semibold' style={{
                    fontFamily: "'Lexend Deca', sans-serif",
                    fontOpticalSizing: 'auto',
                    fontWeight: 500,
                    fontStyle: 'normal',
                }}>
                    Task<span className='text-yellow-300'>PRO</span>
                </h1>

                <CurrentDate />

                <DoorOpen
                    className='sm:h-7 w-7 md:h-8 w-8 cursor-pointer' // Added cursor pointer for better UX
                    onClick={handleLogout} // Call handleLogout on click
                />

            </div>

            <div className='pt-6 flex justify-between items-center'>
                <div>
                    <h2 className='text-2xl font-semibold font-outfit'>Today</h2>
                    <p className='text-mb'>{taskCount} Tasks</p>
                </div>
                <button
                    className='bg-white font-semibold text-purple-500 px-6 py-2 rounded-lg text-md hover:bg-gray-100'
                    onClick={openModal}  // Open modal when clicked
                >
                    Add New
                </button>
            </div>
        </div >
    );
};

export default Header;
