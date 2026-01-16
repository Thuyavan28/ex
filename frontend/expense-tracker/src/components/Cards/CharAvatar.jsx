import { getInitials } from "../../utils/helper";

const CharAvatar = ({ fullName, width, height, style }) => {
  return (
    <div
      className={`
        ${width || "w-12"}
        ${height || "h-12"}
        ${style || "text-lg"}
        flex items-center justify-center
        rounded-full font-medium
        bg-gray-200 text-gray-900
      `}
    >
      {getInitials(fullName || "")}
    </div>
  );
};

export default CharAvatar;
