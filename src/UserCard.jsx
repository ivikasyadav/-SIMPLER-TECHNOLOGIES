const UserCard = ({ name, email }) => {
    return (
        <div
            className="max-w-sm mx-auto mt-8 p-6 border rounded-xl shadow-lg bg-white hover:shadow-xl transition duration-300 transform hover:scale-105"
            aria-label={`User card for ${name}`}
        >
            <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {name ? name[0].toUpperCase() : ""}
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-gray-800">{name || "Unknown User"}</h3>
                    <p className="text-gray-600 text-sm">{email || "No email given"}</p>
                </div>
            </div>
        </div>
    );
};

export default UserCard;