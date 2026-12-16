import Spinner from "../common/Spinner";
import Modal from "./Modal";

const Location = () => (
	<Modal id="location" padding={true}>
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
			}}
		>
			<p>Finding your location..</p>
			<br />
			<Spinner />
		</div>
	</Modal>
);

export default Location;
