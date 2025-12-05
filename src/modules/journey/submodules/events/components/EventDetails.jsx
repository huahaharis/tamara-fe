import { useState } from "react";
import { EventService } from "../services/event.service";
import { Certificates } from "./event-details/Certificates";
import { Champions } from "./event-details/Champions";
import { Committee } from "./event-details/Committee";
import { InvitedPeople } from "./event-details/InvitedPeople";
import { Prerequisites } from "./event-details/Prerequisites";
import { TaskToBeDone } from "./event-details/TaskToBeDone";

const eventService = new EventService();

const Divider = () => {
  return <div className="border-b border-[#8B8B8B66]" />;
};

export const EventDetails = ({
  description,
  eventId,
  details,
  status,
  closeModal,
  refetchData,
  uploadAttendance,
  uploadCertificate,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  async function claimRewardsHandler() {
    setIsLoading(true);
    try {
      const response = await eventService.put.claimRewards(eventId);
      if (response.status !== 200) return alert(response.message);

      alert("Rewards claimed successfully!");
      closeModal();
      refetchData();
    } catch (error) {
      alert("An error occured!");
      console.log({ error });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-4 px-2 -mt-2">
      <Divider />
      <p className="text-sm">{description}</p>
      <div className="flex items-start justify-between gap-4">
        <InvitedPeople people={details.invited_people} />
        <Committee committee={details.committee} />
      </div>
      <Prerequisites prerequisites={details.prerequisites} />
      <Divider />
      <TaskToBeDone
        tasks={details.tasks}
        showCertificateVerificationUploader={uploadCertificate}
        showAttendanceVerificationUploader={uploadAttendance}
      />
      <Divider />
      <Certificates certificates={details.certificates} />
      <Champions champions={details.champions} />
      {status === "CLAIMABLE" && (
        <button
          className="inline-flex items-center justify-center gap-4 bg-primary rounded py-2 px-3 text-white text-xs font-medium disabled:opacity-50"
          disabled={isLoading}
          onClick={claimRewardsHandler}
        >
          Claim rewards
        </button>
      )}
    </div>
  );
};
