import { useAppDispatch, useAppSelector } from "@/hooks/react-redux";
import {
	setCurrentLocation,
	setLngLat,
	setZoom,
	zoomIn,
	zoomOut,
} from "../../actions/MapActions";
import { closeModal, openModal } from "../../actions/ModalActions";

const ControlButtons = () => {
	const dispatch = useAppDispatch();
	const { zooming } = useAppSelector((state) => state.map);

	const getLocation = () => {
		if (navigator.geolocation) {
			dispatch(openModal("location"));
			navigator.geolocation.getCurrentPosition(
				(position) => {
					console.log("geolocation position", position);
					const lat = position.coords.latitude;
					const lng = position.coords.longitude;
					dispatch(closeModal("location"));
					dispatch(setZoom([17]));
					dispatch(setLngLat(lng, lat));
					dispatch(setCurrentLocation(lng, lat));
				},
				(error) => {
					console.log("There was an error", error);
					dispatch(closeModal("location"));
				},
			);
		}
	};

	return (
		<div>
			<div id="controls">
				<div
					className="zoom-button zoom-location"
					onClick={() => getLocation()}
				/>
				<div className="controls-slider">
					<div
						className="zoom-button zoom-plus"
						style={{ marginBottom: "24px" }}
						onClick={() => {
							if (!zooming) {
								dispatch(zoomIn());
							}
						}}
					/>
					<div
						className="zoom-button zoom-minus"
						onClick={() => {
							if (!zooming) {
								dispatch(zoomOut());
							}
						}}
					/>
				</div>
			</div>
		</div>
	);
};

export default ControlButtons;
