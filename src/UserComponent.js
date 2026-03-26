const Profile = (props) => {
  console.log(props);

  return (
    <>
      <h1>{props.nameProps}</h1>
      <hr></hr>
      <h2>{props.bio}</h2>
    </>
  );
};

export default Profile;

export const UserBio = () => {
  return "I am fucking legend ";
};
