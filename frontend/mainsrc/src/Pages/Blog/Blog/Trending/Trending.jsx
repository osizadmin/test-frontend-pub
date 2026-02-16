import { useState } from "react";
import trdStyle from "./trending.module.scss";
import { useFetchBlog } from "../../api/blogApi";

const Trending = () => {


  const { data: getBlog } = useFetchBlog()

  const INITIAL_COUNT = 3;
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const handleLoadMore = () => setVisibleCount(getBlog?.data?.length);
  const handleLoadLess = () => setVisibleCount(INITIAL_COUNT);

  const showButtons = getBlog?.data.length > INITIAL_COUNT;

  return (
    <section className={trdStyle.trenSec}>
      <div className="container">
        <div>
          <h2 className={trdStyle.trenSecTlt}>Trending Blogs</h2>
          <div className="row">
            {getBlog?.data?.slice(0, visibleCount).map((item, i) => (
              <div className="col-lg-4" key={i || item.id}>
                <div className={trdStyle.trenLst}>
                  <p className={trdStyle.trenLstTlt}>{item.blogTitle}</p>
                  <img src={item.blogImage} className="img-fluid" alt="" title="" loading="lazy" />
                  <p className={trdStyle.trenLstCnt}>{item.blogshortdes}.....</p>
                  <a className={trdStyle.trdBtn} href={`blog/${item.blogUrl}`}>Read More</a>
                </div>
              </div>
            ))}
          </div>

          {showButtons && (
            <div className="text-center mt-4">
              {visibleCount < getBlog?.data?.length ? (
                <button className={trdStyle.loadMoreBtn} onClick={handleLoadMore}>
                  Load More
                </button>
              ) : (
                <button className={trdStyle.loadMoreBtn} onClick={handleLoadLess}>
                  Load Less
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section >
  );
};

export default Trending;
