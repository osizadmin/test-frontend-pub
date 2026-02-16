import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { v4 as uuidv4 } from 'uuid';
export const TransferHistorySkeleton = () => {
    const skeletonRows = Array.from({ length: 5 });
    return (
        <SkeletonTheme baseColor="#373a3d" highlightColor="#444">
            {skeletonRows.map(() => (
                <tr key={uuidv4()}>
                    <td>
                        <div className='TransCnTd'>
                            <Skeleton height={25} />
                        </div>
                    </td>
                    <td>
                        <div className='TransCnTd'>
                            <Skeleton height={25} />
                        </div>
                    </td>
                    <td>
                        <div className='TransCnTd'>
                            <Skeleton height={25} />
                        </div>
                    </td>
                    <td><Skeleton height={25} /></td>
                    <td><Skeleton height={25} /></td>
                    <td><Skeleton height={25} /></td>
                    <td><Skeleton height={25} /></td>
                </tr>
            ))}
        </SkeletonTheme>
    );
};

export const PriceSkeleton = () => {
    return (
        <SkeletonTheme baseColor="#373a3d" highlightColor="#444">
                <p><Skeleton height={25} width={150}/></p>
        </SkeletonTheme>
    );
};