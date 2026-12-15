def merge_sort(a):
    def sort(lo, hi):
        if hi - lo <= 1:
            return
        mid = (lo + hi) // 2
        sort(lo, mid)
        sort(mid, hi)

        merged = []
        i, j = lo, mid
        while i < mid and j < hi:
            if a[i] <= a[j]:
                merged.append(a[i])
                i += 1
            else:
                merged.append(a[j])
                j += 1
        merged.extend(a[i:mid])
        merged.extend(a[j:hi])
        a[lo:hi] = merged

    sort(0, len(a))
    return a


if __name__ == "__main__":
    values = [2, 8, 3, 5]
    print(merge_sort(values))
