import { ColorRing } from "react-loader-spinner";

export const WaitingLoader = () => {
    return (
        <div className='page-loader'>
            <div />
        </div>
    );
}

export const ButtonLoader = () => {
    return (
        <button className="btn CmnBtn Btn145-45" >
            <ColorRing
                visible={true}
                height="30"
                width="30"
                ariaLabel="color-ring-loading"
                wrapperStyle={{}}
                wrapperClass="color-ring-wrapper"
                colors={['##F8DC8F', '##F8DC8F', '##F8DC8F', '##F8DC8F', '##F8DC8F']}
            />
        </button>
    )
}
