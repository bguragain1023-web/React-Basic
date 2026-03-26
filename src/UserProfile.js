import pp from "./assets/pp.png";
export const UserProfile = () => {
  return (
    <div className="card">
      <div className="img">
        <img src={pp} width="100px" height="100px" />
      </div>
      <div className="bio">
        <h1 className="text-danger">Brazesh Gurgain</h1>
        <p className="text-black">
          A hardworking, handsome, honest, hero, healthy human being. A best
          motherfucker in the town. This guy is real thiing and you better not
          mess with hm at this point as he might not be in his best behaviour.
          If he is in his best behaviour you are lucky but if he is not, sorry
          boy.
        </p>
      </div>
    </div>
  );
};
