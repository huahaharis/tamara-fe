import { Avatar } from "antd";

import { DetailContainer } from "./DetailContainer";
import { Fragment } from "react";

export const InvitedPeople = ({ people }) => {
  const maxAvatars = 6;

  return (
    <div className="flex-1">
      <DetailContainer title={"10 People Invited"}>
        <div className="flex items-center gap-1">
          {people?.length ? (
            <Fragment>
              <Avatar.Group maxCount={maxAvatars}>
                {people.map((person) => (
                  <Avatar key={person.id} src={person.avatar_url} />
                ))}
              </Avatar.Group>
              {people.length > maxAvatars && (
                <p className="text-black text-xs font-medium">
                  {people.length - maxAvatars}+ More
                </p>
              )}
            </Fragment>
          ) : (
            <p className="text-black text-xs font-medium">-</p>
          )}
        </div>
      </DetailContainer>
    </div>
  );
};
