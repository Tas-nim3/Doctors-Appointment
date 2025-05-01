import { ScaleLoader } from 'react-spinners';

const Loading = () => {
    return (
        <div className="flex justify-center items-center h-screen">
            <ScaleLoader color="black" />
        </div>
    );
};

export default Loading;
