import { Avatar } from "antd";

import { DetailContainer } from "./DetailContainer";
import { Fragment } from "react";

export const Committee = ({ committee }) => {
  const maxAvatars = 6;

  return (
    <div className="flex-1">
      <DetailContainer title={"Committee"}>
        <div className="flex items-center gap-1">
          {committee?.length ? (
            <Fragment>
              <Avatar.Group maxCount={maxAvatars}>
                {committee.map((person) => (
                  <Avatar key={person.id} src={person.avatar_url} />
                ))}
              </Avatar.Group>
              {committee.length > maxAvatars && (
                <p className="text-black text-xs font-medium">
                  {committee.length - maxAvatars}+ More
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
