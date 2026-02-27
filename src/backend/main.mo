import Int "mo:core/Int";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Profile = {
    name : Text;
    lastSeen : Int;
  };

  module Profile {
    public func compare(profile1 : Profile, profile2 : Profile) : Order.Order {
      Text.compare(profile1.name, profile2.name);
    };
  };

  let profiles = Map.empty<Text, Profile>();

  public shared ({ caller }) func updateProfile(name : Text) : async () {
    let profile = {
      name;
      lastSeen = Time.now();
    };
    profiles.add(name, profile);
  };

  public query func getProfile(name : Text) : async Profile {
    switch (profiles.get(name)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) { profile };
    };
  };

  public query func getAllProfiles() : async [Profile] {
    profiles.values().toArray().sort();
  };

  public query func getAllNames() : async [Text] {
    profiles.keys().toArray();
  };

  public query func getLastSeen(name : Text) : async Int {
    switch (profiles.get(name)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) { profile.lastSeen };
    };
  };

  public shared ({ caller }) func clearProfiles() : async () {
    profiles.clear();
  };
};
