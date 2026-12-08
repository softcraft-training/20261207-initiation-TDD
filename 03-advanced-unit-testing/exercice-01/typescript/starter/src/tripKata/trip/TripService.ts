import UserNotLoggedInException from "../exception/UserNotLoggedInException";
import User from "../user/User";
import Trip from "./Trip";

type GetTripList = (user: User) => Trip[];
type getLoggedUser = () => User;

export default class TripService {
    constructor(private getLoggedUser: getLoggedUser, private getTripList: GetTripList) {
    }

    public getTripsByUser(user: User): Trip[] {
        const loggedUser: User = this.getLoggedUser();

        if (loggedUser == null) {
            throw new UserNotLoggedInException();
        }

        const isFriend = this.isFriendWith(user, loggedUser);

        if (!isFriend) return [];

        return this.getTripList(user);
    }

    private isFriendWith(user: User, loggedUser: User) {
        return user.getFriends().some(u => u === loggedUser);
    }
}
