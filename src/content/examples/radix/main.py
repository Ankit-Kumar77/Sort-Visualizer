def radix_sort(a):
    # Use nonnegative integers.
    largest = max(a, default=0)
    place = 1
    while place <= largest:
        buckets = [[] for _ in range(10)]
        for value in a:
            digit = (value // place) % 10
            buckets[digit].append(value)

        i = 0
        for bucket in buckets:
            for value in bucket:
                a[i] = value
                i += 1
        place *= 10
    return a


if __name__ == "__main__":
    values = [21, 13, 12, 22]
    print(radix_sort(values))
