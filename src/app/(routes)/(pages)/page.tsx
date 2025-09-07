import Search from "@/components/home/Search";
import UserNotes from "@/components/home/UserNotes";

const Page = () => {
  return (
    <div className="p-4">
      <section>
        <h2 className="text-blue-500 text-3xl font-bold my-3 ">Search</h2>
        <div className="">
          <Search />
        </div>
      </section>
      <hr className="my-4" />
      <section>
        <h1 className="text-blue-500 text-3xl font-bold my-3">Your Notes</h1>

        <UserNotes />
      </section>
    </div>
  );
};

export default Page;
