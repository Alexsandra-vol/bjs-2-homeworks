function Students(name, gender, age) {
    this.имя = name;
    this.пол = gender;
    this.возраст = age;
    this.отметки = [];
}

Students.prototype.setSubject = function (subjectName) {
    this.subject = subjectName;
};

Students.prototype.addMarks = function (...marksToAdd) {
    if (!this.отметки) {
        return;
    }

    this.отметки.push(...marksToAdd);
};

Students.prototype.getAverage = function () {
    if (!this.отметки || this.отметки.length === 0) {
        return 0;
    }

    const total = this.отметки.reduce(function (sum, mark) {
        return sum + mark;
    }, 0);

    return total / this.отметки.length;
};

Students.prototype.exclude = function (reason) {
    delete this.subject;
    delete this.отметки;
    this.excluded = reason;
};
