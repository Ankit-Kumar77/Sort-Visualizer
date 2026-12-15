def quick_sort(a):
    def sort(lo, hi):
        if lo >= hi:
            return
        pivot = a[hi]
        p = lo
        for j in range(lo, hi):
            if a[j] < pivot:
                if p != j:
                    a[p], a[j] = a[j], a[p]
                p += 1
        if p != hi:
            a[p], a[hi] = a[hi], a[p]
        sort(lo, p - 1)
        sort(p + 1, hi)

    sort(0, len(a) - 1)
    return a


if __name__ == "__main__":
    values = [1, 2, 3, 4, 5]
    print(quick_sort(values))
