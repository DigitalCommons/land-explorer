import {
    useGoCardlessDropin,
    GoCardlessDropinOptions,
} from '@gocardless/react-dropin';

type Props = {
    billingRequestFlowID: string;
    setMandate: (mandate: string) => void;
    closeModal: () => void;
};

const GoCardlessModal = ({ billingRequestFlowID, setMandate, closeModal }: Props) => {
    const config: GoCardlessDropinOptions = {
        billingRequestFlowID: billingRequestFlowID,
        environment: "sandbox", // either live or sandbox
        onSuccess: (billingRequest) => {
            const mandate = billingRequest.mandate_request?.links?.mandate;
            if (mandate) {
                setMandate(mandate);
            }
            closeModal();
        },
        onExit: () => {
            closeModal();
        },
    };

    const {
        open, exit, ready, error,
    } = useGoCardlessDropin(config);

    if (ready) {
        open();
    }

    return <div>{error && <p>Error: {error.message}</p>}</div>;

}



export default GoCardlessModal;
