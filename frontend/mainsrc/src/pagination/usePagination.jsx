export const usePaginationRange = ({ total, current, size }) => {
    const pagination = []
    let i = 1

    const NofoPages = Math.ceil(total / size)

    while (i <= NofoPages) {
        if (i <= 1 ||
            i >= (total - 2) ||
            i >= (current - 1 && i <= current + 1)) {
            pagination.push(i);
            i++;
        } else {
            pagination.push('. . .');
            i = i < current ? current - 1 : total - 2;
        }
    }

    return pagination;
}