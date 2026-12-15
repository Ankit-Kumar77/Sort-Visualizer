def counting_sort(a):
    # Use nonnegative integers with a small key range.
    counts = [0] * (max(a, default=0) + 1)
    for value in a:
        counts[value] += 1
    for i in range(1, len(counts)):
        counts[i] += counts[i - 1]

    output = [0] * len(a)
    for value in reversed(a):
        counts[value] -= 1
        output[counts[value]] = value
    a[:] = output
    return a


if __name__ == "__main__":
    values = [3, 1, 2, 3, 1]
    print(counting_sort(values))
