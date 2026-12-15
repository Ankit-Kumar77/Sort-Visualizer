def insertion_sort(a):
    for i in range(1, len(a)):
        j = i
        while j > 0 and a[j - 1] > a[j]:
            a[j - 1], a[j] = a[j], a[j - 1]
            j -= 1
    return a


if __name__ == "__main__":
    values = [1, 2, 3, 5, 4, 6]
    print(insertion_sort(values))
