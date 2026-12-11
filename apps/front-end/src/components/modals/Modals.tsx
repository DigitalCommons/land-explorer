import Download from "./Download";
import EmailShare from "./EmailShare";
import FeedbackForm from "./FeedbackForm";
import FeedbackPopUp from "./FeedbackPopUp";
import FeedbackSuccess from "./FeedbackSuccess";
import LinkShare from "./LinkShare";
import Location from "./Location";
import NewMap from "./NewMap";
import OpenMap from "./OpenMap";
import SaveCopy from "./SaveCopy";
import SaveSnapshot from "./SaveSnapshot";
import UserAccountSettings from "./UserAccountSettings/UserAccountSettings";
import UserGuidePrompt from "./UserGuidePrompt";

const Modals = () => (
	<div>
		<EmailShare />
		<Download />
		<LinkShare />
		<SaveCopy />
		<SaveSnapshot />
		<OpenMap />
		<Location />
		<NewMap />
		<FeedbackForm />
		<FeedbackPopUp />
		<FeedbackSuccess />
		<UserGuidePrompt />
		<UserAccountSettings />
	</div>
);

export default Modals;
